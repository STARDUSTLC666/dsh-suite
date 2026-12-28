import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { createRequire } from 'node:module'
import { load as yamlLoad, DEFAULT_SCHEMA, Type } from 'js-yaml'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

test('cordis.patch.yml 是合法 YAML 且为含 insert 的数组', () => {
  const doc = yamlLoad(readFileSync(join(root, 'cordis.patch.yml'), 'utf8'))
  assert.ok(Array.isArray(doc))
  assert.equal(doc.length, 1)
  assert.ok(Array.isArray(doc[0].insert))
})

test('组合补丁恰好包含 18 个组件且 id 唯一', () => {
  const doc = yamlLoad(readFileSync(join(root, 'cordis.patch.yml'), 'utf8'))
  const entries = doc[0].insert
  assert.equal(entries.length, 18)
  const ids = entries.map((e) => e.id)
  assert.equal(new Set(ids).size, 18, 'id 有重复')
  for (const entry of entries) {
    assert.ok(typeof entry.name === 'string' && entry.name !== '', '每个条目必须有 name')
  }
})

test('组合补丁的 name 与 18 个组件包名一一对应', () => {
  const doc = yamlLoad(readFileSync(join(root, 'cordis.patch.yml'), 'utf8'))
  const known = [
    'dsh-calendar', 'dsh-cite', 'dsh-code-security', 'dsh-codex-port', 'dsh-dingtalk',
    '@stardustlc/dsh-docker', '@stardustlc/dsh-dream', 'dsh-email', 'dsh-ffmpeg', 'dsh-flakefinder',
    'dsh-hyperframes', 'dsh-minimal-ptc', 'dsh-ppt', 'dsh-remotion', 'dsh-rss',
    'dsh-slack', 'dsh-sql', 'dsh-voice',
  ]
  const patchNames = doc[0].insert.map((e) => e.name)
  assert.deepEqual([...patchNames].sort(), [...known].sort())
})

test('package.json 元数据：许可证/关键词/入口', () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  assert.equal(pkg.name, '@stardustlc/dsh-suite')
  assert.equal(pkg.license, 'MIT')
  assert.ok(pkg.keywords.includes('dsh-plugin'))
  assert.equal(pkg.dsh.manifestVersion, 1)
  assert.deepEqual(pkg.dsh.bundle.patch, ['./cordis.patch.yml', './ptc-minimal.patch.yml', './on-demand.patch.yml'])
  assert.equal(pkg.exports['./locale/*.json'], './locale/*.json')
  assert.ok(existsSync(join(root, 'locale/zh.json')))
  assert.ok(existsSync(join(root, 'locale/en.json')))
})

test('README 双语文档齐备', () => {
  assert.ok(existsSync(join(root, 'README.md')))
  assert.ok(existsSync(join(root, 'README.en.md')))
})

test('套件 PTC 通过已安装组件的公开入口等待定时服务，不在启动中切换 disabled', () => {
  const schema = DEFAULT_SCHEMA.extend([new Type('tag:yaml.org,2002:js', { kind: 'scalar', construct: value => ({ __jsExpr: value }) })])
  const preset = yamlLoad(readFileSync(join(root, 'ptc-minimal.patch.yml'), 'utf8'), { schema })[0].insert[0].config.plugins
  const row = preset.find(entry => entry.id === 'tool-schedule')
  assert.equal(row.name, 'dsh-minimal-ptc/schedule-tools')
  assert.equal(row.disabled, undefined)
  const require = createRequire(join(root, 'package.json'))
  assert.ok(existsSync(require.resolve(row.name)), 'Published PTC component must export the optional scheduling module')
  const persona = preset.find(entry => entry.id === 'persona')
  assert.equal(persona.name, 'dsh-minimal-ptc/ptc-persona', 'Suite must use the same SDK-preserving persona as standalone PTC')
  assert.ok(existsSync(require.resolve(persona.name)), 'The pinned registry component must export the PTC persona')
})

test('组合补丁条目字段受约束（防注释/字段混入）', () => {
  const doc = yamlLoad(readFileSync(join(root, 'cordis.patch.yml'), 'utf8'))
  const allowed = new Set(['id', 'name', 'config', 'disabled'])
  for (const entry of doc[0].insert) {
    for (const key of Object.keys(entry)) {
      assert.ok(allowed.has(key), `补丁条目出现未知字段：${key}`)
    }
    if (entry.config !== undefined) {
      assert.ok(typeof entry.config === 'object' && !Array.isArray(entry.config) && entry.config !== null, `${entry.id} 的 config 必须是对象`)
    }
  }
})

test('套件声明全部 18 个 npm 组件依赖，避免用户重复启用组件层', () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  const entries = yamlLoad(readFileSync(join(root, 'cordis.patch.yml'), 'utf8'))[0].insert
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), entries.map(entry => entry.name).sort())
  for (const version of Object.values(pkg.dependencies)) assert.match(version, /^\d+\.\d+\.\d+$/, '组件应锁定已验证的 npm 版本')
})

test('冻结锁文件与全部组件版本一致，源码安装不会退回旧版', () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  const lock = yamlLoad(readFileSync(join(root, 'pnpm-lock.yaml'), 'utf8'))
  const dependencies = lock.importers['.'].dependencies
  assert.deepEqual(Object.keys(dependencies).sort(), Object.keys(pkg.dependencies).sort())
  for (const [name, version] of Object.entries(pkg.dependencies)) {
    assert.equal(dependencies[name].specifier, version, `${name} 的锁文件声明已过期`)
    assert.equal(dependencies[name].version.split('(')[0], version, `${name} 的实际解析版本已过期`)
    assert.match(lock.packages[`${name}@${version}`]?.resolution?.integrity ?? '', /^sha512-/, `${name} 缺少 npm 包完整性记录`)
  }
})

test('双语安装命令只启用套件，避免 duplicate loader entry id', () => {
  for (const file of ['README.md', 'README.en.md', 'docs/USAGE.md', 'docs/USAGE.en.md']) {
    const readme = readFileSync(join(root, file), 'utf8')
    const commands = [...readme.matchAll(/^dsh plugin --profile (?:web|desktop) add ([^\n]+)/gm)].map(match => match[1].trim())
    const expected = file.startsWith('docs/') ? ['@stardustlc/dsh-suite', 'github:STARDUSTLC666/dsh-suite'] : ['@stardustlc/dsh-suite']
    assert.deepEqual(commands, expected, file)
  }
})

test('dsh-dream 补丁配置包含全部默认键', () => {
  const doc = yamlLoad(readFileSync(join(root, 'cordis.patch.yml'), 'utf8'))
  const dream = doc[0].insert.find((entry) => entry.id === 'dream')
  assert.deepEqual(dream.config, {
    maxSessions: 10,
    maxCharsPerSession: 6000,
    autoCollect: true,
    autoRetrieve: true,
    autoMaxCallsPerDay: 4,
    autoCooldownMs: 600000,
  })
})

test('sync-workbench-ui.mjs 默认只读校验 updates ui-kit 并拒绝覆盖 v3/v4 工作台模板', () => {
  const script = join(root, 'scripts/sync-workbench-ui.mjs')
  const defaultRun = spawnSync(process.execPath, [script], { encoding: 'utf8' })
  assert.equal(defaultRun.status, 0, defaultRun.stderr)
  assert.match(defaultRun.stdout, /Verified update-footer UI kit/)

  const checkRun = spawnSync(process.execPath, [script, '--check'], { encoding: 'utf8' })
  assert.equal(checkRun.status, 0, checkRun.stderr)

  const refuseRun = spawnSync(process.execPath, [script, '--plugins'], { encoding: 'utf8' })
  assert.notEqual(refuseRun.status, 0)
  assert.match(refuseRun.stderr, /Refusing --plugins/)
})

test('PTC selects one host presentation and loads workflow and Ralph only on compatible hosts', () => {
  const schema = DEFAULT_SCHEMA.extend([new Type('tag:yaml.org,2002:js', { kind: 'scalar', construct: value => ({ expression: value }) })])
  const preset = yamlLoad(readFileSync(join(root, 'ptc-minimal.patch.yml'), 'utf8'), { schema })[0].insert[0].config.plugins
  const rows = [...preset, ...preset.find(row => row.id === 'delegation').config]
  const cases = [
    [{}, 'dsh-agent-tool-presentation', true],
    [{ setExecutor() {} }, 'dsh-tool-executor-ptc', true],
    [{ setRoot() {}, registered() {} }, 'dsh-tool-registry-ptc', true],
    [{ setRoot() {}, getRegistration() {} }, 'dsh-tool-registry-ptc', false],
    [{ setRoot() {}, setExecutor() {}, getRegistration() {} }, 'dsh-tool-registry-ptc', false],
  ]
  for (const [tools, presentation, hasWorkflow] of cases) {
    const ctx = { get: key => key === 'tools' ? tools : undefined }
    const active = rows.filter(row => {
      if (row.disabled?.expression) return !new Function('ctx', 'return (' + row.disabled.expression + ')')(ctx)
      return row.disabled !== true
    })
    const presenters = active.filter(row => ['tool-presentation', 'tool-executor-ptc', 'tool-registry-ptc'].includes(row.id))
    assert.deepEqual(presenters.map(row => row.name), ['@deepseek-ai/' + presentation])
    for (const id of ['workflow-ptc', 'tool-ralph']) assert.equal(active.some(row => row.id === id), hasWorkflow, id)
    assert.equal(active.some(row => row.id === 'tool-workflow'), false)
    assert.ok(active.some(row => row.id === 'tool-subagent'))
  }
})
