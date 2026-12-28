import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import vm from 'node:vm'

const require = createRequire(import.meta.url)
const { gte } = createRequire(require.resolve('../packages/updates/package.json'))('semver')
const components = require('../package.json').dependencies
const react = { createContext: () => ({}), memo: f => f, forwardRef: f => f, createElement: () => ({}), Component: class {} }

for (const version of ['4.1', '4.2']) {
  test('installed suite shares and releases both update coordinators on Cordis ' + version, async () => {
    const services = {
      profileContext: { dir: 'unused' },
      connection: { fetch: { register() {} } },
      pluginManager: { listBundles() {}, installBundle() {}, removeBundle() {}, cancelInstall() {} },
    }
    const plugins = [], effects = [], entries = []
    const root = { get: name => services[name], plugin(def) { plugins.push(def.name); return {} } }
    // In 4.2 even a guarded string read must lose to the symbol.
    const parent = version === '4.1' ? { root } : {
      [Symbol.for('cordis.root')]: root,
      get root() { throw new Error('cannot get property "root" without inject') },
    }
    const browser = vm.createContext({
      window: { __ModuleLoader__: { load: def => entries.push(def) } },
      clearTimeout, setTimeout, URL, TextEncoder, TextDecoder,
    })
    for (const [name, expected] of Object.entries(components)) {
      const local = createRequire(require.resolve(name + '/package.json'))
      const pkg = local('./package.json')
      assert.equal(pkg.version, expected, name)
      const scope = Object.assign(Object.create(parent), {
        get: root.get, effect: setup => effects.push(setup()),
      })
      // Resolve the installed dependency at the component, not the workspace source.
      const updates = local('@stardustlc/dsh-updates/package.json')
      assert.equal(updates.version, pkg.dependencies[updates.name], name)
      assert.ok(gte(updates.version, '0.2.14'), name + ' needs filtered bundle scans')
      const { registerUpdates } = await import(pathToFileURL(local.resolve('@stardustlc/dsh-updates')))
      registerUpdates({ inject: (_, attach) => attach(scope) }, { name })

      // DingTalk has a distinct Node client. Exercise the shipped browser export.
      const client = pkg.exports['./client']
      vm.runInContext(readFileSync(local.resolve(client.default ?? client), 'utf8'), browser, { filename: name })
      const plugin = entries.pop().factory(id => id === 'react' ? react : {})
      plugin.apply({
        slots: { inject() {}, register() {} }, locale: { getSnapshot: () => ({ active: 'en' }) }, effect() {},
        inject(names, attach) { if (names.includes('remote.pluginManager')) attach(scope) },
      })
    }
    assert.deepEqual(plugins, ['stardustlc-plugin-update-coordinator', 'stardustlc-plugin-updates-client'])
    const hosts = globalThis[Symbol.for('stardustlc.plugin-updates.host.v1')]
    const host = hosts.get(services.profileContext)
    const client = vm.runInContext("globalThis[Symbol.for('stardustlc.plugin-updates.client.v1')]", browser).get(root)
    assert.deepEqual([...host.refs.values()], Object.keys(components))
    assert.deepEqual([...client.refs.values()].map(p => [p.name, p.packageVersion]), Object.entries(components))
    for (const dispose of effects.reverse()) dispose()
    clearTimeout(host.timer)
    clearTimeout(client.timer)
    hosts.delete(services.profileContext)
    assert.equal(host.refs.size, 0)
    assert.equal(client.refs.size, 0)
  })
}
