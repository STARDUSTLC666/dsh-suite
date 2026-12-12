import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { parseArgs } from 'node:util'
import { dump, load } from 'js-yaml'
import { groupIds, toolGroup } from '../lib/tool-groups.js'
import { offlineEnvironment } from './lib/offline.mjs'

const { values } = parseArgs({ options: Object.fromEntries(['cli', 'tarball', 'report', 'baseline'].map(k => [k, { type: 'string' }])) })
if (!values.cli || !values.tarball) throw new Error('Expected --cli <dsh/lib/bin.js> --tarball <suite.tgz> [--report path] [--baseline smoke.json]')
const cli = realpathSync(values.cli), tarball = realpathSync(values.tarball)
const json = path => JSON.parse(readFileSync(path, 'utf8'))
const yaml = path => load(readFileSync(path, 'utf8'))
const save = (path, data) => writeFileSync(path, JSON.stringify(data, null, 2) + '\n')
const pkg = json(join(import.meta.dirname, '../package.json'))
const root = join(import.meta.dirname, '../../.harness-validation')
mkdirSync(root, { recursive: true })
const run = mkdtempSync(join(root, 'suite-demand-')), env = offlineEnvironment(run)
const home = env.DSH_HOME, profile = join(home, 'profiles/web'), modules = join(profile, 'node_modules')
const cwd = join(run, 'fixtures'), registry = 'https://registry.npmjs.org/'
Object.assign(env, {
  DSH_AGENTS_HOME: join(home, 'agents'), DSH_PERMISSION_MODE: 'read-only', DSH_TELEMETRY_DISABLED: '1',
  APPDATA: join(run, 'roaming'), LOCALAPPDATA: join(run, 'local'), NO_PROXY: 'localhost,127.0.0.1,::1',
  npm_config_userconfig: join(run, '.npmrc'), npm_config_cache: join(run, 'npm-cache'), npm_config_registry: registry,
  PNPM_HOME: join(run, 'pnpm'),
})
console.log(`Isolated Web profile under ${run}`)
for (const dir of [cwd, profile]) mkdirSync(dir, { recursive: true })
writeFileSync(env.npm_config_userconfig, `registry=${registry}\n`)
writeFileSync(join(profile, 'pnpm-workspace.yaml'), dump({
  packages: ['.'], nodeLinker: 'hoisted', autoInstallPeers: false,
  minimumReleaseAgeExclude: Object.entries(pkg.dependencies).map(([name, version]) => `${name}@${version}`),
}))
const options = { cwd, env, windowsHide: true, timeout: 300000, maxBuffer: 8 * 1024 * 1024 }
const install = execFileSync(process.execPath, [cli, 'plugin', '--profile', 'web', 'add', tarball], options)
writeFileSync(join(run, 'install.log'), install)
const manifest = json(join(profile, 'package.json')), installed = json(join(modules, pkg.name, 'package.json'))
assert.deepEqual(manifest.dsh.profile.bundles.filter(name => !name.startsWith('@deepseek-ai/')), [pkg.name])
assert.equal(installed.version, pkg.version)
assert.deepEqual(installed.dependencies, pkg.dependencies)
const lock = yaml(join(profile, 'pnpm-lock.yaml')), expected = yaml(join(import.meta.dirname, '../pnpm-lock.yaml'))
const integrity = 'sha512-' + createHash('sha512').update(readFileSync(tarball)).digest('base64')
const fileKeys = Object.keys(lock.packages).filter(key => key.startsWith(`${pkg.name}@file:`))
assert.equal(fileKeys.length, 1)
assert.equal(lock.packages[fileKeys[0]].resolution.integrity, integrity)
for (const [name, version] of Object.entries(pkg.dependencies)) {
  const key = `${name}@${version}`
  assert.equal(json(join(modules, name, 'package.json')).version, version)
  assert.equal(manifest.dependencies?.[name], undefined)
  assert.match(expected.packages[key].resolution.integrity, /^sha512-/)
  assert.equal(lock.packages[key].resolution.integrity, expected.packages[key].resolution.integrity)
}
execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc2=size=160x96:rate=25:duration=1', '-an', '-c:v', 'mpeg4', 'sample.mp4'], options)
const probe = 'dsh-suite-test-runner', dest = join(modules, probe)
mkdirSync(dest)
save(join(dest, 'package.json'), { name: probe, version: '0.0.0', type: 'module', main: 'probe.mjs' })
copyFileSync(join(import.meta.dirname, 'lib/demand-probe.mjs'), join(dest, 'probe.mjs'))

async function exercise(full) {
  const mode = full ? 'full' : 'demand', report = join(run, `${mode}.json`)
  const config = { cli, report, full, workspace: cwd, groups: groupIds, names: [...toolGroup.keys()] }
  if (values.baseline) config.baseline = realpathSync(values.baseline)
  const patches = [{ insert: [{ id: probe, name: probe, config }] }]
  if (full) patches.unshift({ id: 'suite-on-demand', disabled: true })
  writeFileSync(join(profile, 'cordis.patch.yml'), dump(patches))
  const child = spawn(process.execPath, [cli, 'web', '--no-open', '--host', '127.0.0.1', '--port', '0'], {
    cwd, env, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'],
  })
  const exit = new Promise(resolveExit => child.once('close', () => resolveExit(true)))
  let logs = '', error
  child.once('error', e => { error = e })
  for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => { logs = (logs + chunk).slice(-80000) })
  try {
    const deadline = Date.now() + 90000
    while (Date.now() < deadline && child.exitCode === null) {
      if (error) throw error
      try {
        const result = json(report)
        assert.ok(result.ok, result.error)
        console.log(mode, result.summary)
        return result
      } catch (e) {
        if (e.code !== 'ENOENT' && !(e instanceof SyntaxError)) throw e
      }
      await delay(250)
    }
    throw new Error(`${mode} did not finish. See ${run}`)
  } finally {
    child.kill()
    if (!await Promise.race([exit, delay(5000, false, { ref: false })])) { child.kill('SIGKILL'); await exit }
    writeFileSync(join(run, `${mode}.log`), logs.replace(/https?:[^\s]+/g, '[url]'))
  }
}

const full = await exercise(true), demand = await exercise(false)
assert.deepEqual(demand.inventory, full.inventory)
assert.deepEqual(demand.expanded, full.steps[0].names)
assert.ok(demand.summary.bytes < full.summary.bytes)
const report = resolve(values.report || join(run, 'report.json'))
mkdirSync(dirname(report), { recursive: true })
save(report, {
  ok: true, run, node: process.version, host: json(join(dirname(cli), '../package.json')).version,
  permissionMode: env.DSH_PERMISSION_MODE, model: 'scripted local fixture', tarball, integrity,
  comparedToBaseline: Boolean(values.baseline), pinnedComponents: pkg.dependencies,
  full: full.summary, demand: demand.summary, inventory: full.inventory,
  declarationBytesSaved: full.summary.bytes - demand.summary.bytes,
})
console.log(`Passed. Report saved to ${report}`)
