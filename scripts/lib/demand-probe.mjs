import { writeFileSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { randomUUID } from 'node:crypto'
import assert from 'node:assert/strict'

export const inject = ['appReady', 'tools', 'skills', 'agents', 'llm', 'agentPresets', 'systemPrompt']
export function apply(ctx, config) {
  const report = { ok: false, steps: [], results: [], errors: [] }
  const write = () => writeFileSync(config.report, JSON.stringify(report, null, 2))
  ctx.on('agent/error', ({ error }) => { report.errors.push(error.stack ?? error.message) })
  ctx.on('session/event', (_session, { type, data }) => {
    if (type === 'tool/result' || type === 'tool/ptc-dispatch') {
      const result = data.message ?? data
      report.results.push({ name: data.name ?? result.toolCallId, failed: !!result.isError, text: result.content?.[0]?.text?.slice(0, 330) })
    }
  })
  ctx.effect(() => ctx.appReady.onReady(() => {
    void exercise(ctx, config, report).then(() => { report.ok = true }, error => {
      report.error = error.stack ?? String(error)
    }).finally(write)
  }))
}

async function exercise(ctx, config, report) {
  const { LlmAdapter, createUserMessage } = await import(pathToFileURL(createRequire(config.cli).resolve('@deepseek-ai/dsh-llm')).href)
  const registryApi = typeof ctx.tools.setRoot === 'function'
  const inventory = (registryApi ? ctx.tools.getAll() : ctx.tools.definitions()).map(tool => tool.name).sort()
  const skills = (await ctx.skills.list()).map(skill => skill.name).sort()
  const rootTools = inventory.filter(name => name !== 'suite_use')
  const pptNames = names => names.filter(name => name.startsWith('ppt_')).sort()
  assert.deepEqual(pptNames(inventory), [], 'PPT tools must not leak into the root registry')
  function checkInventory(activated) {
    const sessionTools = pptNames(activated.names)
    assert.equal(new Set(sessionTools).size, 13)
    assert.equal(sessionTools.length, 13)
    report.inventory = { tools: rootTools.concat(sessionTools).sort(), skills }
    report.summary.sessionTools = sessionTools.length
    if (config.baseline) {
      const baseline = JSON.parse(readFileSync(config.baseline, 'utf8')).registry
      // A current smoke baseline also includes suite_use. Full mode explicitly
      // disables that row, while on-demand mode must match the complete list.
      if (baseline.tools.includes('suite_use') && !config.full) {
        assert.deepEqual(inventory.concat(sessionTools).sort(), baseline.tools)
      } else {
        assert.deepEqual(report.inventory.tools, baseline.tools.filter(name => name !== 'suite_use'))
      }
      assert.deepEqual(skills, baseline.skills)
    }
  }
  assert.equal(inventory.filter(name => name === 'suite_use').length, config.full ? 0 : 1)
  const responses = []
  class Fixture extends LlmAdapter {
    async *stream(options) {
      const tools = options.tools ?? []
      const step = { names: tools.map(tool => tool.name), bytes: Buffer.byteLength(JSON.stringify(tools)) }
      if (step.names.includes('run_code')) {
        const system = JSON.stringify(options.messages.filter(message => message.role === 'system'))
        step.sdk = { discovery: system.includes('suite_use'), media: system.includes('ffmpeg_probe'), mail: system.includes('email_list') }
      }
      const auxiliary = options.purpose !== undefined || tools.length === 0
      if (!auxiliary) report.steps.push(step)
      const action = auxiliary ? null : responses.shift()
      const block = action ? { type: 'tool-call', id: `call-${report.steps.length}`, name: action.name, arguments: JSON.stringify(action.args) }
        : { type: 'text', text: 'ok' }
      yield { type: 'block-start', index: 0, blockType: block.type }
      if (action) yield { type: 'tool-call-delta', index: 0, id: block.id, name: block.name, argumentsDelta: block.arguments }
      else yield { type: 'text-delta', index: 0, text: block.text }
      yield { type: 'block-end', index: 0, block }
      yield { type: 'finish', reason: { kind: action ? 'tool-calls' : 'stop' } }
    }
  }
  const provider = 'suite-local-fixture'
  const adapter = ctx.llm.registerAdapter([provider], new Fixture())
  const handles = []
  async function create(ptc = false) {
    const handle = await ctx.agents.create({ sessionId: 'suite-e2e-' + randomUUID(), meta: { cwd: config.workspace },
      agentOptions: { provider, model: 'fixture' },
      setup: scope => ctx.agentPresets.mount(scope, ptc ? 'ptc-minimal' : 'standard').then(() => undefined) })
    handles.push(handle)
    return handle.agent
  }
  async function chat(agent, text, ...actions) {
    const count = report.steps.length
    responses.push(...actions)
    agent.followup(createUserMessage({ content: [{ type: 'text', text }], source: { kind: 'user' } }))
    await agent.whenIdle()
    assert.deepEqual(report.errors, [])
    assert.equal(report.steps.length - count, actions.length + 1)
    return report.steps.slice(count)
  }
  try {
    const a = await create()
    const [plain] = await chat(a, '你好，写一句春天的问候。')
    assert.equal(plain.names.includes('ffmpeg_probe'), config.full)
    assert.equal(plain.names.includes('suite_use'), !config.full)
    report.summary = { registered: inventory.length, skills: skills.length, plain: plain.names.length, bytes: plain.bytes }
    assert.deepEqual(pptNames(plain.names), [])
    const loadPpt = { name: 'skill', args: { name: 'dsh-ppt' } }
    if (config.full) {
      const [, activated] = await chat(a, '加载演示文稿技能', loadPpt)
      assert.equal(report.results.at(-1).failed, false)
      checkInventory(activated)
      return
    }
    const [mail] = await chat(a, '一起看看邮件和日历')
    assert.ok(mail.names.includes('email_list') && mail.names.includes('calendar_list') && !mail.names.includes('ffmpeg_probe'))
    const [followup] = await chat(a, '继续')
    assert.deepEqual(followup.names, mail.names)
    const first = handles.pop()
    await first.dispose()
    const resumed = await ctx.agents.resume({ resumeSessionId: a.session.id, agentOptions: { provider, model: 'fixture' },
      setup: scope => ctx.agentPresets.mount(scope, 'standard').then(() => undefined) })
    handles.push(resumed)
    const [restored] = await chat(resumed.agent, '接着刚才的任务')
    assert.deepEqual(restored.names, mail.names)
    report.summary.resumed = true
    // Validate what the very first model step actually sees, before any suite_use call.
    const [video] = await chat(await create(), 'Ｒｅｍｏｔｉｏｎ 和 HyperFrame')
    assert.ok(video.names.includes('hyperframes_project') && video.names.includes('remotion_project'))
    assert.ok(!video.names.includes('ffmpeg_probe') && !video.names.includes('email_list'))
    const [reader] = await chat(await create(), '读出最近订阅的文章')
    assert.ok(reader.names.includes('rss_list') && reader.names.includes('voice_tts'))
    assert.ok(!reader.names.includes('remotion_project') && !reader.names.includes('email_list'))
    const [ordinary] = await chat(await create(), '帮我写个 React 组件')
    assert.deepEqual(ordinary.names, plain.names)
    report.summary.firstStepRouting = true
    const b = await create()
    const [fresh, plus, done] = await chat(b, '看看测试样本', { name: 'suite_use', args: { groups: ['ffmpeg'] } },
      { name: 'ffmpeg_probe', args: { input: 'sample.mp4' } })
    assert.deepEqual(fresh.names, plain.names)
    assert.ok(plus.names.includes('ffmpeg_probe') && !plus.names.includes('email_list'))
    assert.deepEqual(done.names, plus.names)
    assert.ok(report.results.length >= 2)
    assert.equal(report.results.at(-1).failed, false)
    assert.match(report.results.at(-1).text, /160x96/)
    const c = await create()
    const [, invalid] = await chat(c, '试试不可用的分组', { name: 'suite_use', args: { groups: ['voice', 'invalid'] } })
    assert.ok(report.results.at(-1).failed)
    assert.deepEqual(invalid.names, plain.names)
    const [, voice] = await chat(c, '加载指定技能', { name: 'skill', args: { name: 'voice-workflow' } })
    assert.equal(report.results.at(-1).failed, false)
    assert.deepEqual(voice.names, plain.names.concat(config.names.filter(name => name.startsWith('voice_'))).sort())
    const [, all] = await chat(c, '加载所有分组', { name: 'suite_use', args: { groups: config.groups } })
    assert.equal(report.results.at(-1).failed, false)
    assert.deepEqual(config.names.filter(name => !all.names.includes(name)), [])
    assert.deepEqual(config.names.filter(name => plain.names.includes(name)), [])
    assert.deepEqual(plain.names.concat(config.names).sort(), all.names)
    report.expanded = all.names.filter(name => name !== 'suite_use')
    const [, ppt, themes] = await chat(c, '加载演示文稿技能', loadPpt, { name: 'ppt_themes', args: {} })
    assert.ok(report.results.slice(-2).every(result => !result.failed))
    checkInventory(ppt)
    assert.deepEqual(themes.names, ppt.names)
    assert.deepEqual(ppt.names, all.names.concat(pptNames(ppt.names)).sort())
    const [separate] = await chat(await create(), '你好')
    assert.deepEqual(separate.names, plain.names, 'PPT and selected groups must stay local to their session')
    report.summary.catalog = { groups: config.groups.length, names: config.names.length, withPpt: ppt.names.length }
    const ptc = await create(true)
    const before = report.results.length
    const [start, loaded, probe] = await chat(ptc, '查看样本', { name: 'run_code', args: {
      description: 'Load the media group', code: 'console.log(await tools.suite_use({groups:["ffmpeg"]}))' } },
    { name: 'run_code', args: { description: 'Probe the sample', code: 'console.log((await tools.ffmpeg_probe({input:"sample.mp4"})).durationSeconds)' } })
    assert.deepEqual(start.names, ['run_code'])
    assert.deepEqual(loaded.names, ['run_code'])
    assert.deepEqual(probe.names, ['run_code'])
    assert.deepEqual(start.sdk, { discovery: true, media: false, mail: false })
    assert.deepEqual(loaded.sdk, { discovery: true, media: true, mail: false })
    const nested = report.results.slice(before)
    assert.ok(nested.some(row => row.name === 'ffmpeg_probe' && !row.failed && /160x96/.test(row.text)))
    assert.ok(nested.some(row => row.name === 'suite_use' && !row.failed))
    assert.ok(nested.every(row => !row.failed))
    // DSH 0.3 exposes only run_code at the PTC root. Inspect its scoped bindings.
    const bindings = registryApi ? ctx.tools.registrations.getAll(ptc) : ctx.tools.schemas(ptc)
    assert.ok(bindings.some(tool => tool.name === 'ffmpeg_probe'))
    assert.ok(!bindings.some(tool => tool.name === 'email_list'))
    Object.assign(report.summary, { mailAndCalendar: mail.names.length, media: plus.names.length, ptc: true, probe: true })
  } finally {
    for (const handle of handles) await handle.dispose()
    adapter.dispose?.()
  }
}
