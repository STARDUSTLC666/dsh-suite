import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { registerUpdates } from '../lib/index.js'
import { wrapClient } from '../lib/build.js'

// Cordis 4.2 rejects even an optional read of an undeclared string service.
// Cordis 4.1 inherits the root as a normal context property.
function child(root, modern, effects) {
  const ctx = Object.create(modern ? { [Symbol.for('cordis.root')]: root } : { root })
  ctx.inject = function (_names, attach) { attach(this) }
  ctx.get = root.get
  ctx.effect = setup => effects.push(setup())
  return new Proxy(ctx, {
    get(target, key, receiver) {
      if (typeof key === 'string' && !(key in target)) throw new Error('cannot get property "' + key + '" without inject')
      return Reflect.get(target, key, receiver)
    },
  })
}

for (const modern of [true, false]) {
  const version = modern ? '4.2' : '4.1'
  test('Cordis ' + version + ' host participants share one root coordinator and release their references', () => {
    const services = {
      profileContext: { dir: 'unused' },
      connection: { fetch: { register() {} } },
      pluginManager: { listBundles() {}, installBundle() {}, removeBundle() {}, cancelInstall() {} },
    }
    const effects = [], plugins = []
    const root = { get: name => services[name], plugin(def) { plugins.push(def.name); return {} } }
    for (const name of ['dsh-ppt', 'dsh-cite']) registerUpdates(child(root, modern, effects), { name })
    assert.deepEqual(plugins, ['stardustlc-plugin-update-coordinator'])
    const pool = globalThis[Symbol.for('stardustlc.plugin-updates.host.v1')]
    const record = pool.get(services.profileContext)
    assert.deepEqual([...record.refs.values()], ['dsh-ppt', 'dsh-cite'])
    effects.forEach(dispose => dispose())
    assert.equal(record.refs.size, 0)
    clearTimeout(record.timer)
    pool.delete(services.profileContext)
  })

  test('Cordis ' + version + ' browser bundles share the same root across independent scopes', () => {
    const effects = [], plugins = [], entries = []
    const root = { plugin(def) { plugins.push(def.name); return {} } }
    const context = vm.createContext({ window: { __ModuleLoader__: { load: def => entries.push(def) } }, clearTimeout, setTimeout })
    const source = 'window.__ModuleLoader__.load({id:"example",factory:require=>({apply(){}})})'
    for (const name of ['dsh-ppt', 'dsh-cite']) {
      vm.runInContext(wrapClient(source, name), context)
      entries.pop().factory(() => ({})).apply(child(root, modern, effects))
    }
    assert.deepEqual(plugins, ['stardustlc-plugin-updates-client'])
    const record = vm.runInContext("globalThis[Symbol.for('stardustlc.plugin-updates.client.v1')]", context).get(root)
    assert.equal(record.refs.size, 2)
    effects.forEach(dispose => dispose())
    assert.equal(record.refs.size, 0)
    clearTimeout(record.timer)
  })
}
