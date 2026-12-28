import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const smoke = readFileSync(new URL('../scripts/smoke-harness.mjs', import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const match = /writeFileSync\(join\(probeDir, 'index\.mjs'\), `([\s\S]*?)\n`\)/.exec(smoke)
assert.ok(match, 'Smoke entry must emit its real probe module')
const source = match[1].replace(/^import .*\n/gm, '').replace(/^export /gm, '')

async function runProbe(reply, withPpt = false, registryApi = false, sdkText) {
  const scoped = []
  const session = { append(type, data, opts) {
    assert.equal(type, 'user/message')
    assert.equal(opts.surfaceOp, 'append')
    assert.equal(data.source.kind, 'skill-invocation')
    assert.equal(data.source.name, 'dsh-ppt')
    scoped.push('ppt_themes')
  } }
  const requests = []
  const names = ['hyperframes_health', 'remotion_health']
  let report, done
  const finished = new Promise(resolve => { done = resolve })
  const context = {
    writeFileSync(_path, text) { report = JSON.parse(text); done() },
    AbortSignal,
    Date,
    ctx: {
      effect(fn) { fn() },
      appReady: { onReady(fn) { fn() } },
      tools: {
        definitions: () => names.map(name => ({ name })),
        schemas: agent => names.concat(agent?.session === session ? scoped : []).map(name => ({ name })),
        async execute(input) {
          assert.ok(Array.isArray(input.calls), 'Current DSH API accepts a calls batch')
          assert.equal(input.calls.length, 1)
          const call = input.calls[0]
          assert.equal(call.type, 'tool-call')
          assert.equal(call.id, 'smoke-' + call.name)
          assert.equal(typeof call.arguments, 'string')
          assert.deepEqual(JSON.parse(call.arguments), {})
          assert.equal(input.signal.aborted, false)
          requests.push(call)
          return reply(call)
        },
      },
      skills: { list: async () => withPpt ? [{ name: 'dsh-ppt' }] : [], get: async () => ({ content: 'Demo' }) },
      agentPresets: { list: async () => [{ id: 'ptc-minimal' }], mount: async () => {} },
      agents: { create: async () => ({ agent: { session }, dispose: async () => {} }) },
      systemPrompt: { assemble: async () => ({ tools: [{ name: 'run_code' }], sections: [] }) },
    },
  }
  if (registryApi) {
    const { tools } = context.ctx
    const { schemas, execute } = tools
    context.ctx.tools = {
      execute, setRoot() {},
      getAll: agent => agent ? [{ name: 'run_code' }] : schemas(),
      registrations: { getAll: schemas },
    }
    context.createRequire = path => path === 'base' ? name => {
      assert.equal(name, '@deepseek-ai/dsh-tools/pipeline')
      return { ToolStep: { capture: (registry, agent) => ({ agent, declarations: registry.getAll(agent) }) } }
    } : { resolve: () => 'base' }
    context.ctx.systemPrompt.assemble = async ({ scope, toolStep }) => {
      assert.equal(scope, toolStep.agent)
      return { tools: toolStep.declarations, sections: [{ text: sdkText ?? 'declare const tools: ' + names.concat(scoped).join(' ') }] }
    }
  }
  runInNewContext(source + '\napply(ctx, {report:"probe.json"})', context)
  await finished
  return { report, requests }
}

test('generated smoke probe dispatches current tool-call batches and reads their individual results', async () => {
  const { report, requests } = await runProbe(call => ({ results: [{ callId: call.id, result: { isError: false, value: { ok: true, name: call.name } } }] }))
  assert.equal(report.error, undefined)
  assert.deepEqual(requests.map(call => call.name), ['hyperframes_health', 'remotion_health'])
  assert.equal(report.skillHealth.hyperframes_health.value.name, 'hyperframes_health')
  assert.equal(report.skillHealth.remotion_health.value.ok, true)
})

test('generated smoke probe rejects an incomplete or mismatched batch response', async () => {
  for (const response of [{ results: [] }, { results: [{ callId: 'another-call', result: { isError: false, value: { ok: true } } }] }]) {
    const { report } = await runProbe(() => response)
    assert.match(report.error, /incomplete|mismatch/i)
    assert.equal(report.skillHealth, undefined)
  }
})

test('generated smoke probe counts session-scoped PPT tools apart from startup registrations', async () => {
  const { report } = await runProbe(call => ({ results: [{ callId: call.id, result: { isError: false, value: { ok: true } } }] }), true)
  assert.equal(report.error, undefined)
  assert.deepEqual(report.sessionTools, ['ppt_themes'])
  assert.ok(!report.rootTools.includes('ppt_themes'))
  assert.ok(report.tools.includes('ppt_themes'))
  assert.ok(report.presetRuntime.registeredTools.includes('ppt_themes'))
})


test('DSH 0.3 captures the PTC model step separately from its session bindings', async () => {
  const { report } = await runProbe(call => ({ results: [{ callId: call.id, result: { isError: false, value: { ok: true } } }] }), true, true)
  assert.equal(report.error, undefined)
  assert.deepEqual(report.rootTools, ['hyperframes_health', 'remotion_health'])
  assert.deepEqual(report.sessionTools, ['ppt_themes'])
  assert.deepEqual(report.presetRuntime.modelTools, ['run_code'])
  assert.deepEqual(report.presetRuntime.registeredTools, ['hyperframes_health', 'ppt_themes', 'remotion_health'])
  assert.equal(report.presetRuntime.sdkPresent, true)
  assert.deepEqual(report.presetRuntime.sdkMissingTools, [])
})

test('DSH 0.4 requires a callable signature for every PTC binding, including scoped tools', async () => {
  const reply = call => ({ results: [{ callId: call.id, result: { isError: false, value: { ok: true } } }] })
  const globals = 'tools.hyperframes_health: (args: {}) => Promise<{}>\ntools.remotion_health: (args: {}) => Promise<{}>'
  const partial = await runProbe(reply, true, true, globals + '\nUse ppt_themes here')
  assert.equal(partial.report.presetRuntime.sdkPresent, true)
  assert.deepEqual(partial.report.presetRuntime.sdkMissingTools, ['ppt_themes'])
  const complete = await runProbe(reply, true, true, globals + '\ntools.ppt_themes: (args: {}) => Promise<{}>')
  assert.equal(complete.report.presetRuntime.sdkPresent, true)
  assert.deepEqual(complete.report.presetRuntime.sdkMissingTools, [])
})
