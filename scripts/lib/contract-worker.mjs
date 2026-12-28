import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import yaml from 'js-yaml'

const [harnessRoot, input, output, suiteManifestFile] = process.argv.slice(2)
const report = { ok: false, plugins: [], tools: 0, skills: 0, healthChecks: 0, outputChecks: 0, registryLossChecks: 0, mockedRequests: [] }
let host
const disposers = []
const importFile = (file) => import(pathToFileURL(file).href)
async function execute(input) {
  if (typeof host.tools.setExecutor !== 'function' && typeof host.tools.setRoot !== 'function') return host.tools.execute(input)
  const batch = await host.tools.execute({ calls: [{ type: 'tool-call', id: input.callId, name: input.name, arguments: JSON.stringify(input.arguments) }], signal: input.signal })
  assert.equal(batch.results.length, 1, 'Native executor must settle the one admitted call')
  assert.equal(batch.results[0].callId, input.callId)
  return batch.results[0].result
}

try {
  const toolsPackage = join(harnessRoot, 'packages/core/tools/package.json')
  const require = createRequire(toolsPackage)
  const toolsApi = await importFile(join(harnessRoot, 'packages/core/tools/lib/index.js'))
  const { Context } = await importFile(require.resolve('@deepseek-ai/cordis'))
  const cliRequireForHarness = createRequire(join(harnessRoot, 'apps/cli/package.json'))
  const catalog = JSON.parse(readFileSync(input, 'utf8'))
  const boot = await importFile(cliRequireForHarness.resolve('@deepseek-ai/dsh-app-boot'))
  if (typeof boot.evaluatePluginCompatibility === 'function') {
    const runtimeVersion = boot.getDshRuntimeVersion()
    const manifests = catalog.map(plugin => plugin.manifest)
    if (suiteManifestFile) manifests.push(JSON.parse(readFileSync(suiteManifestFile, 'utf8')))
    report.compatibility = {
      status: 'passed', runtimeVersion,
      packages: manifests.map(manifest => ({
        name: manifest.name, version: manifest.version,
        issue: boot.evaluatePluginCompatibility(manifest, {}, runtimeVersion) ?? null,
      })),
    }
    const incompatible = report.compatibility.packages.filter(pkg => pkg.issue !== null)
    if (incompatible.length > 0) {
      report.compatibility.status = 'failed'
      throw new Error('Official DSH preflight rejected: ' + incompatible.map(pkg => boot.pluginCompatibilityWarning(pkg.issue)).join('\n'))
    }
  } else {
    report.compatibility = { status: 'skipped', reason: 'This older DSH runtime does not expose plugin compatibility preflight' }
  }
  let hasModernPtcRuntime = false
  try { cliRequireForHarness.resolve('@deepseek-ai/dsh-workflow-ptc'); hasModernPtcRuntime = true } catch { hasModernPtcRuntime = false }
  const { default: SystemPrompt } = await importFile(require.resolve('@deepseek-ai/dsh-system-prompt'))
  const { default: Skills } = await importFile(join(harnessRoot, 'packages/skill/skill/lib/index.js'))
  host = new Context()
  if (SystemPrompt.inject?.includes?.('sessionProjections')) {
    const projection = cliRequireForHarness.resolve('@deepseek-ai/dsh-session-projection')
    const { SessionDataService } = await importFile(createRequire(projection).resolve('@deepseek-ai/dsh-session-data'))
    const { SessionProjectionRegistry } = await importFile(projection)
    await host.plugin(SessionDataService)
    await host.plugin(SessionProjectionRegistry)
  }
  await host.plugin(SystemPrompt)
  await host.plugin(toolsApi.default)
  // alpha.3 separates tool registration from executor selection and moves
  // program SDK rendering to the PTC executor package. Keep older hosts too.
  let sdkApi = toolsApi
  const registryApi = typeof host.tools.setRoot === 'function'
  let presetRegistry
  if (registryApi) {
    // 0.3 mounts a root registry from the base bundle, which owns both dependencies.
    const base = createRequire(cliRequireForHarness.resolve('@deepseek-ai/dsh-base'))
    // 0.4 removed the workflow packages. Reflect the host's preset registration
    // API so the plugin follows the same declarative path as the real CLI.
    if (typeof host.tools.getRegistration === 'function') {
      const registry = await importFile(base.resolve('@deepseek-ai/dsh-agent-preset-registry'))
      assert.equal(typeof registry.default.prototype.register, 'function')
      presetRegistry = registry.default.prototype
    }
    await host.plugin(await importFile(base.resolve('@deepseek-ai/dsh-tool-registry-native')))
    sdkApi = await importFile(base.resolve('@deepseek-ai/dsh-tool-registry-ptc'))
  } else if (typeof host.tools.setExecutor === 'function') {
    const native = await importFile(cliRequireForHarness.resolve('@deepseek-ai/dsh-tool-executor-native'))
    await host.plugin(native)
  }
  if (typeof sdkApi.renderToolsSdk !== 'function') {
    sdkApi = await importFile(cliRequireForHarness.resolve('@deepseek-ai/dsh-tool-executor-ptc'))
  }
  await host.plugin(Skills)
  report.harnessVersion = JSON.parse(readFileSync(toolsPackage, 'utf8')).version

  // Health checks use a closed fixture list. Sending messages, synthesis,
  // downloads, subprocesses and scans are never dispatched by this worker.
  globalThis.fetch = async (input) => {
    const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url)
    assert.equal(url.origin + url.pathname, 'https://api.crossref.org/works', 'Unexpected contract fetch')
    report.mockedRequests.push('Crossref health fixture')
    return Response.json({ status: 'ok', message: { items: [] } })
  }
  const subprocess = {
    spawn(spec) {
      assert.ok(spec.argv.includes('-version') || spec.argv.includes('--version') || spec.argv[1] === 'version', 'Only version probes have subprocess fixtures')
      report.mockedRequests.push('subprocess version fixture: ' + spec.argv[0])
      const text = 'offline fixture 1.0.0\n'
      return {
        done: Promise.resolve({ exitCode: 0, signal: null }),
        collected: { stdout: { readFrom: () => ({ text }) }, stderr: { readFrom: () => ({ text: '' }) } },
        terminate() {},
      }
    },
  }
  // 与真实宿主一致的 appReady：插件（dsh-minimal-ptc）在 onReady 回调里物化预设，
  // 契约校验需要它同步跑一次，否则 mock context 里是 undefined。
  const appReady = {
    onReady(listener) {
      const dispose = listener()
      return typeof dispose === 'function' ? dispose : () => {}
    },
  }
  const schemas = []
  const skillNames = new Set()
  for (const plugin of catalog) {
    const item = { name: plugin.name, ok: false, tools: [], skills: [], fixtures: [], warnings: [] }
    report.plugins.push(item)
    const definitions = []
    const skillRegistrations = []
    const registrationErrors = []
    try {
      const module = await importFile(join(plugin.directory, plugin.manifest.main ?? 'lib/index.js'))
      assert.equal(typeof module.apply, 'function', 'Plugin must export apply')
      const settings = {
        writable: false,
        register(_namespace, _schema, options) {
          return { get: () => options?.base ?? {}, replace: async () => { throw new Error('Contract settings are read-only') } }
        },
        describe: () => [],
      }
      const context = {
        logger: { warn: (message) => item.warnings.push(String(message)), info() {} },
        settings, subprocess, appReady,
        // 与真实宿主 0.1.6 对齐：ptcRuntime 存在时插件会物化 modern 预设（否则引用已下线的 workflow-worker-thread）。
        ptcRuntime: hasModernPtcRuntime ? {} : undefined,
        agentPresets: presetRegistry,
        tools: {
          setRoot: registryApi ? host.tools.setRoot.bind(host.tools) : undefined,
          getRegistration: host.tools.getRegistration?.bind(host.tools),
          setExecutor: typeof host.tools.setExecutor === 'function' ? host.tools.setExecutor.bind(host.tools) : undefined,
          register(...args) {
            try {
              assert.equal(args.length, 1, 'tools.register accepts exactly one definition')
              const definition = args[0]
              assert.match(definition.name, /^[A-Za-z0-9_-]+$/)
              assert.equal(typeof definition.description, 'string')
              assert.equal(typeof definition.execute, 'function')
              toolsApi.assertObjectJsonSchema(definition.parameters)
              toolsApi.assertSupportedJsonSchema(definition.output.schema)
              assert.deepEqual(JSON.parse(JSON.stringify(definition.parameters)), definition.parameters)
              assert.deepEqual(JSON.parse(JSON.stringify(definition.output.schema)), definition.output.schema)
              const dispose = host.tools.register(definition)
              definitions.push(definition)
              schemas.push({ name: definition.name, description: definition.description, parameters: definition.parameters, output: definition.output.schema })
              item.tools.push(definition.name)
              return dispose
            } catch (error) {
              registrationErrors.push(error.message)
              throw error
            }
          },
        },
        skills: {
          get(name, options) { return host.skills.get(name, options) },
          register(definition) {
            try {
              assert.ok(!skillNames.has(definition.name), 'Duplicate skill: ' + definition.name)
              const registration = { definition, dispose: host.skills.register(definition) }
              skillRegistrations.push(registration)
              skillNames.add(definition.name)
              item.skills.push(definition.name)
              return () => registration.dispose()
            } catch (error) {
              registrationErrors.push(error.message)
              throw error
            }
          },
        },
        on(event, listener, options) {
          if (event === 'dispose') { disposers.push(listener); return () => {} }
          return host.on(event, listener, options)
        },
        effect(callback) { const dispose = callback(); if (typeof dispose === 'function') disposers.push(dispose) },
        inject(keys, install) {
          // Replay a restored skill invocation through PPT's actual registration hook.
          // The live skill call and cross-session isolation are checked by verify:demand.
          if (plugin.name === 'dsh-ppt' && keys.length === 1 && keys[0] === 'agents') {
            const session = { snapshotEvents: () => [{ type: 'user/message', data: {
              source: { kind: 'skill-invocation', form: 'instructions', name: 'dsh-ppt' },
            } }] }
            const agent = { session, ctx: { tools: context.tools } }
            install({ agents: { list: () => [agent] }, effect: context.effect, on: context.on })
          }
          return () => {}
        },
        get(name) { return this[name] },
      }
      const usedServices = new Set()
      // Cordis object form maps service names to intercept configuration;
      // it does not have separate required/optional service lists.
      const requiredServices = Array.isArray(module.inject) ? module.inject : Object.keys(module.inject ?? {})
      const injectionErrors = []
      // Cordis resolves services on property access, not when cloning an ordinary
      // context with object spread (e.g. the email approval adapter).
      const services = ['tools', 'skills', 'settings', 'subprocess', 'appReady']
      for (const name of services) Object.defineProperty(context, name, { enumerable: false })
      const checkedContext = new Proxy(context, {
        get(target, key, receiver) {
          if (services.includes(key)) {
            usedServices.add(key)
            if (!requiredServices.includes(key)) {
              injectionErrors.push('Missing inject declaration for ' + key)
              assert.fail(injectionErrors.at(-1))
            }
          }
          return Reflect.get(target, key, receiver)
        },
      })
      await module.apply(checkedContext, plugin.config)
      item.requiredServices = [...requiredServices]
      item.usedServices = [...usedServices]
      assert.deepEqual(injectionErrors, [], 'Service injection errors were swallowed by apply')
      assert.deepEqual(registrationErrors, [], 'Some registrations were swallowed by apply')
      if (Array.isArray(module.SKILL_NAMES)) assert.equal(item.skills.length, module.SKILL_NAMES.length, 'Not all bundled skills registered')
      if (plugin.name === 'dsh-minimal-ptc') {
        const preset = join(process.env.DSH_HOME, '.agent-presets/ptc-minimal')
        // Resolve only active rows, just as the real loader does. An optional
        // current-host tool must not be imported by the legacy-host verifier.
        const jsSchema = yaml.DEFAULT_SCHEMA.extend([new yaml.Type('tag:yaml.org,2002:js', { kind: 'scalar', construct: value => ({ __jsExpr: value }) })])
        const activeReferences = rows => rows.flatMap(row => {
          const disabled = typeof row.disabled?.__jsExpr === 'string'
            ? new Function('ctx', `return (${row.disabled.__jsExpr})`)(context)
            : row.disabled === true
          if (disabled) return []
          return [typeof row.name === 'string' && row.name.startsWith('@deepseek-ai/') ? row.name : [], ...(row.group ? activeReferences(row.config) : [])].flat()
        })
        const loadRows = file => yaml.load(readFileSync(file, 'utf8'), { schema: jsSchema })
        let references
        if (presetRegistry) {
          const bundle = suiteManifestFile ?? join(plugin.directory, 'package.json')
          const patch = './ptc-minimal.patch.yml'
          assert.ok(JSON.parse(readFileSync(bundle, 'utf8')).dsh.bundle.patch.includes(patch))
          const rows = loadRows(join(dirname(bundle), patch)).flatMap(operation => operation.insert ?? [])
          const presets = rows.filter(row => row.name === '@deepseek-ai/dsh-agent-preset' && row.config?.id === 'ptc-minimal')
          assert.equal(presets.length, 1, 'Expected one declarative ptc-minimal preset')
          const [row] = presets
          const presetPlugin = await importFile(cliRequireForHarness.resolve(row.name))
          const { plugins } = presetPlugin.default.Config(row.config)
          assert.ok(plugins.length > 0, 'Empty declarative ptc-minimal preset')
          references = [row.name, ...activeReferences(plugins)]
          assert.ok(references.includes('@deepseek-ai/dsh-tool-registry-ptc'), 'Missing PTC tool registry')
        } else {
          for (const filename of ['preset.yml', 'agent.cordis.yml', 'gitbash-executor.mjs']) assert.ok(existsSync(join(preset, filename)), 'Preset materialization missing: ' + filename)
          references = activeReferences(loadRows(join(preset, 'agent.cordis.yml')))
        }
        item.presetModules = [...new Set(references)]
        for (const specifier of item.presetModules) cliRequireForHarness.resolve(specifier)
      } else {
        assert.ok(definitions.length > 0, 'Plugin registered no tools')
        const fixtures = definitions.filter((definition) => definition.name.endsWith('_health') || definition.name === 'ppt_themes')
        assert.ok(fixtures.length > 0, 'Plugin has no read-only output contract fixture')
        for (const definition of fixtures) {
          const result = await execute({ callId: 'contract-' + definition.name, name: definition.name, arguments: {}, signal: AbortSignal.timeout(10000) })
          assert.equal(result.isError, false, JSON.stringify(result.content))
          if (Array.isArray(module.SKILL_NAMES)) {
            assert.equal(result.value.ok, true, 'Bundled skill health must confirm actual registrations')
          }
          assert.deepEqual(toolsApi.validateJsonSchemaValue(definition.output.schema, result.value), [])
          assert.deepEqual(JSON.parse(JSON.stringify(result.value)), result.value)
          assert.ok(result.content.every((block) => block.type === 'text' && typeof block.text === 'string'))
          item.fixtures.push({ name: definition.name, schemaValid: true, ...(typeof result.value.ok === 'boolean' ? { fixtureOk: result.value.ok } : {}) })
          report.outputChecks += 1
          if (definition.name.endsWith('_health')) report.healthChecks += 1
        }
        if (plugin.name === 'dsh-code-security') {
          const target = join(process.cwd(), 'contract-review.js')
          writeFileSync(target, 'export const fixture = true\n')
          const result = await execute({ callId: 'contract-secure-scan', name: 'secure_scan', arguments: { target }, signal: AbortSignal.timeout(10000) })
          assert.equal(result.isError, false, JSON.stringify(result.content))
          assert.equal(result.value.filesScanned, 1)
          assert.equal(result.value.baseline, null)
          assert.match(result.content.map(block => block.text ?? '').join('\n'), /安全审查：通过\n文件 1 个/,
            'The model-visible scan must agree with its canonical result')
          item.fixtures.push({ name: 'secure_scan', schemaValid: true })
          report.outputChecks += 1
        }
        if (plugin.name === '@stardustlc/dsh-dream') {
          const { SESSION_FORMAT_VERSION } = await importFile(join(harnessRoot, 'packages/core/session/lib/index.js'))
          const config = module.resolveConfig(plugin.config)
          const directory = join(config.sessionsRoot, 'contract-workspace', 'contract-session')
          mkdirSync(directory, { recursive: true })
          const event = (type, seq, data) => ({ type, seq, time: 1000 + seq, data })
          writeFileSync(join(directory, `session.v${SESSION_FORMAT_VERSION}.jsonl`), [
            { type: 'session', version: SESSION_FORMAT_VERSION, id: 'contract-session', createdAt: 1000, isSeeded: false },
            event('turn/start', 0, { turn: 1 }),
            { ...event('user/message', 1, { id: 'u', role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: 'contract human request' }] }), surfaceOp: 'append' },
            { ...event('assistant/message', 2, { turn: 1, step: 1, message: { id: 'a', role: 'assistant', source: { kind: 'model' }, content: [
              { type: 'reasoning', text: 'contract private reasoning' }, { type: 'text', text: 'contract final answer' },
            ] }, stream: [] }), surfaceOp: 'append' },
          ].map(row => JSON.stringify(row)).join('\n') + '\n')
          const result = await execute({ callId: 'contract-dream-digest', name: 'dream_digest', arguments: { mode: 'full' }, signal: AbortSignal.timeout(10000) })
          assert.equal(result.isError, false, JSON.stringify(result.content))
          assert.equal(result.value.count, 1, 'The current Harness session generation must be readable')
          const rendered = result.content.map(block => block.text ?? '').join('\n')
          assert.match(rendered, /contract human request/)
          assert.match(rendered, /contract final answer/)
          assert.doesNotMatch(rendered, /contract private reasoning/)
          item.fixtures.push({ name: 'dream_digest', schemaValid: true, sessionVersion: SESSION_FORMAT_VERSION })
          report.outputChecks += 1
        }
        if (Array.isArray(module.SKILL_NAMES) && definitions.some(definition => definition.name.endsWith('_health'))) {
          const registration = skillRegistrations[0]
          const health = definitions.find(definition => definition.name.endsWith('_health'))
          assert.ok(registration && health, 'Skill bundles need a registered skill and health tool')
          await registration.dispose()
          try {
            const missing = await execute({ callId: 'contract-missing-' + health.name,
              name: health.name, arguments: {}, signal: AbortSignal.timeout(10000) })
            assert.equal(missing.isError, false, 'Health must describe missing registrations as a result')
            assert.equal(missing.value.ok, false, 'Health must detect a skill removed from the real registry')
            assert.deepEqual(toolsApi.validateJsonSchemaValue(health.output.schema, missing.value), [])
          } finally {
            registration.dispose = host.skills.register(registration.definition)
          }
          const restored = await execute({ callId: 'contract-restored-' + health.name,
            name: health.name, arguments: {}, signal: AbortSignal.timeout(10000) })
          assert.equal(restored.isError, false)
          assert.equal(restored.value.ok, true, 'Health must observe a matching registration restored in the host')
          report.registryLossChecks += 1
        }
      }
      item.ok = true
    } catch (error) {
      item.error = error.message
    }
  }
  // The 0.3 PTC registry only exports the TypeScript renderer. Keep checking both on older releases.
  const renderers = [['typescript', sdkApi.renderToolsSdk]]
  if (!registryApi || sdkApi.renderToolsSdkPy) renderers.push(['python', sdkApi.renderToolsSdkPy])
  for (const [language, render] of renderers) {
    const sdk = render(schemas)
    assert.ok(typeof sdk === 'string' && sdk.length > 0, language + ' PTC SDK did not render')
    for (const schema of schemas) assert.ok(sdk.includes(schema.name), language + ' PTC SDK missing ' + schema.name)
  }
  report.tools = registryApi ? host.tools.getAll().length : host.tools.schemas().length
  report.skills = (await host.skills.list()).length
  report.ptcLanguages = renderers.map(([language]) => language)
  report.ok = report.plugins.every((plugin) => plugin.ok)
} catch (error) {
  report.error = error.message
} finally {
  for (const dispose of disposers.reverse()) {
    try { await dispose() } catch (error) { report.ok = false; report.cleanupError = error.message }
  }
  if (host) {
    try { await host.fiber.dispose() } catch (error) { report.ok = false; report.cleanupError = error.message }
  }
  writeFileSync(output, JSON.stringify(report, null, 2) + '\n')
  if (!report.ok) process.exitCode = 1
}
