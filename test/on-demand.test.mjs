import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { load } from 'js-yaml'
import { fromMessage, groupIds, groups, toolGroup, requestedGroups } from '../lib/tool-groups.js'
import { activation } from '../lib/activation.js'
import { installRouting } from '../lib/on-demand.js'

const user = (text, kind = 'user') => ({ source: { kind }, content: [{ type: 'text', text }] })
const fold = (state, type, data) => activation.apply(state, { type, data })
const call = (state, callId, name, args) => fold(state, 'tool/call', { callId, name, arguments: JSON.stringify(args) })
const result = (state, toolCallId, isError) => fold(state, 'tool/result', { message: { toolCallId, isError } })

test('Suite patch can be disabled independently and each routed tool and skill belongs to one group', () => {
  const patch = load(readFileSync(new URL('../on-demand.patch.yml', import.meta.url), 'utf8'))
  assert.deepEqual(patch, [{ insert: [{ id: 'suite-on-demand', name: '@stardustlc/dsh-suite/on-demand' }] }])
  assert.equal(new Set(groupIds).size, 16)
  assert.equal(toolGroup.size, 115)
  for (const field of ['id', 'skills', 'tools']) {
    const values = groups.flatMap(group => group[field])
    assert.equal(new Set(values).size, values.length)
  }
  for (const [name, id] of toolGroup) assert.deepEqual(fromMessage(user(name)), [id], name)
  assert.deepEqual(fromMessage(user('PPT ppt_create run_code email_custom email_list_more')), [])
})

test('only human text and exact skill invocations can activate groups from a message', () => {
  assert.deepEqual(fromMessage(user('查收件箱和日历，再把邮件朗读出来')).sort(), ['calendar', 'email', 'voice'])
  assert.deepEqual(fromMessage(user('Check mail, my CalDAV appointments and FFprobe')).sort(), ['calendar', 'email', 'ffmpeg'])
  assert.deepEqual(fromMessage(user('写一封问候信')), [])
  for (const source of ['plugin', 'system-prompt', 'skill-catalog', 'tool', 'agent-message', 'webhook']) {
    assert.deepEqual(fold(activation.init(), 'user/message', user('email_list 日历', source)), activation.init())
  }
  assert.deepEqual(fromMessage({ source: { kind: 'user' }, content: [null, { type: 'image', text: '邮箱' }] }), [])
  assert.deepEqual(fromMessage({ ...user('日历'), source: { kind: 'skill-invocation', name: 'voice-workflow' } }), ['voice'])
})

test('only paired successful calls activate groups, including calls from an existing session', () => {
  const start = fold(activation.init(), 'user/message', user('你好'))
  const pending = call(call(start, 'a', 'suite_use', { groups: ['voice', 'ffmpeg'] }), 'b', 'skill', { name: 'remotion-docs' })
  assert.equal(result(pending, 'unrelated'), pending)
  assert.deepEqual(result(result(pending, 'a', true), 'b').active, ['remotion'])
  assert.deepEqual(result(result(pending, 'b', true), 'a', false).active, ['voice', 'ffmpeg'])
  assert.deepEqual(result(call(start, 'c', 'email_list'), 'c').active, ['email'])
  for (const event of ['step/start', 'step/end', 'turn/end']) assert.deepEqual(result(fold(pending, event), 'a'), start)
  assert.equal(fold(start, 'tool/call', { callId: 'a', name: 'skill', arguments: '{' }), start)
  assert.equal(call(start, 'b', 'suite_use', { groups: ['email', 'bad'] }), start)
  assert.equal(call(start, 'c', 'skill', { name: 'dsh-ppt' }), start)
})

test('only successful nested PTC dispatches activate groups', () => {
  const start = activation.init()
  const data = { name: 'suite_use', arguments: { groups: ['email', 'email', 'voice'] } }
  for (const isError of [true, undefined]) assert.equal(fold(start, 'tool/ptc-dispatch', { ...data, isError }), start)
  const next = fold(start, 'tool/ptc-dispatch', { ...data, isError: false })
  assert.deepEqual(next.active, ['email', 'voice'])
  assert.deepEqual(fold(next, 'tool/ptc-dispatch', { name: 'skill', arguments: { name: 'dream-protocol' }, isError: false }).active, ['email', 'voice', 'dream'])
  assert.deepEqual(fold(start, 'tool/ptc-dispatch', { name: 'ffmpeg_probe', isError: false }).active, ['ffmpeg'])
})

test('the checkpoint contains no prompts, arguments or results and rejects invalid group IDs and duplicate calls', () => {
  const state = call(fold(activation.init(), 'user/message', user('给小明发邮件')), 'one', 'suite_use', { groups: ['sql'], note: 'secret' })
  assert.deepEqual(state, { chat: true, active: ['email'], pending: [{ id: 'one', groups: ['sql'] }] })
  const restored = activation.stateSchema.parse({ ...state, text: 'secret', pending: [{ ...state.pending[0], text: 'secret' }] })
  assert.deepEqual(restored, state)
  for (const invalid of [null, { ...state, active: ['bad'] }, { ...state, active: ['rss', 'rss'] },
    { ...state, pending: [null] }, { ...state, pending: [...state.pending, ...state.pending] }]) {
    assert.throws(() => activation.stateSchema.parse(invalid), /Invalid Suite/)
  }
  for (const bad of [null, 'email', [], ['email', 'none'], new Array(2), Array(17).fill('email')]) assert.deepEqual(requestedGroups(bad), [])
})

function host() {
  const events = {}, agents = new Map(), cleanups = []
  const registry = new Map(['email_list', 'email_send', 'calendar_list', 'email_custom', 'ppt_create'].map(name => [name, { name }]))
  const tools = {
    definitions: () => [...registry.values()],
    get: (name, agent) => agent?.denied(name) ? undefined : registry.get(name),
    register: tool => registry.set(tool.name, tool), restrict: () => assert.fail('must restrict only agent tools'),
  }
  const ctx = { tools, agents: { list: () => agents.values(), get: id => agents.get(id) },
    sessionProjections: { register: () => ({ stateOf: session => session.state }) },
    effect: fn => cleanups.push(fn()), on: (name, fn) => { events[name] = fn } }
  function create(id, preset = []) {
    const restrictions = new Set([preset])
    const agent = { status: 'idle', session: { id, state: activation.init() },
      denied: name => [...restrictions].some(deny => deny.includes(name)),
      ctx: { tools: { restrict({ deny }) {
        assert.ok(deny.length && deny.every(name => registry.has(name)))
        restrictions.add(deny)
        return () => restrictions.delete(deny)
      } } } }
    agents.set(id, agent)
    events['agent/created']?.({ agent })
    return agent
  }
  return { ctx, create, registry, events, claim: (agent, text) => events['agent/inbox/claimed']({ agent, message: user(text) }),
    end: agent => events['session/event'](agent.session, { type: 'step/end' }), close: () => cleanups.forEach(fn => fn()) }
}

test('agent routing preserves preset permissions, combines claimed inputs and releases only its own restrictions', async () => {
  const h = host(), a = h.create('one', ['email_send'])
  await installRouting(h.ctx)
  const b = h.create('two'), c = h.create('automated'), restricted = h.create('limited', ['suite_use'])
  h.claim(a, '你好')
  h.claim(b, '你好')
  h.claim(restricted, '你好')
  assert.ok(a.denied('email_list') && b.denied('email_list'))
  assert.ok(!a.denied('email_custom') && !a.denied('ppt_create') && !c.denied('email_list') && !restricted.denied('email_list'))
  h.claim(a, '打开邮件')
  h.claim(a, '查日历')
  assert.ok(!a.denied('email_list') && !a.denied('calendar_list') && a.denied('email_send'))
  assert.ok(b.denied('email_list'))
  a.session.state = fold(activation.init(), 'user/message', user('日历'))
  h.end(a)
  assert.ok(a.denied('email_list') && !a.denied('calendar_list'))
  h.registry.set('voice_tts', { name: 'voice_tts' })
  h.events['tools/change']()
  h.end(a)
  assert.ok(a.denied('voice_tts'))
  h.events['agent/disposed']({ agent: b })
  assert.ok(!b.denied('email_list') && a.denied('email_list'))
  h.close()
  assert.ok(!a.denied('email_list') && a.denied('email_send'))
})

test('older hosts, occupied discovery names and unsupported agent scopes retain existing tools', async () => {
  const h = host()
  await installRouting({ ...h.ctx, sessionProjections: undefined })
  assert.ok(!h.ctx.tools.get('suite_use'))
  const existing = { name: 'suite_use' }
  h.ctx.tools.register(existing)
  await installRouting(h.ctx)
  assert.equal(h.ctx.tools.get('suite_use'), existing)
  assert.deepEqual(h.events, {})
  const other = host()
  await installRouting(other.ctx)
  const a = other.create('legacy')
  a.ctx.tools = {}
  other.claim(a, 'hello')
  assert.ok(!a.denied('email_list'))
})

test('discovery only requests groups and respects cancellation and the chat boundary', async () => {
  const h = host()
  await installRouting(h.ctx)
  const tool = h.ctx.tools.get('suite_use'), agent = h.create('one')
  h.claim(agent, 'hello')
  const args = { groups: ['email', 'email'] }
  await assert.rejects(tool.execute(args, {}), /chat session/)
  await assert.rejects(tool.execute(args, { agent, signal: AbortSignal.abort() }), { name: 'AbortError' })
  await assert.rejects(tool.execute({ groups: ['email', 'bad'] }, { agent }), /Choose/)
  assert.deepEqual((await tool.execute(args, { agent })).requested, ['email'])
  assert.ok(agent.denied('email_list'))
  agent.session.state = fold(fold(activation.init(), 'user/message', user('hello')), 'tool/ptc-dispatch', {
    name: 'suite_use', arguments: args, isError: false,
  })
  h.end(agent)
  assert.ok(!agent.denied('email_list'))
})

test('DSH 0.3 PTC routes through the scoped registration and respects unavailable or shadowed discovery', async () => {
  const h = host(), { tools } = h.ctx
  const get = tools.get
  tools.getAll = tools.definitions
  delete tools.definitions
  tools.setRoot = () => assert.fail('routing must preserve the host root')
  tools.registrations = { get }
  tools.get = (name, agent) => agent ? (name === 'run_code' ? { name } : undefined) : get(name)
  await installRouting(h.ctx)
  const ptc = h.create('ptc', ['email_send'])
  h.claim(ptc, 'hello')
  assert.ok(ptc.denied('email_list') && ptc.denied('calendar_list'))
  h.claim(ptc, '邮件')
  assert.ok(!ptc.denied('email_list') && ptc.denied('email_send') && ptc.denied('calendar_list'))
  const blocked = h.create('blocked', ['suite_use'])
  h.claim(blocked, 'hello')
  assert.ok(!blocked.denied('calendar_list'))
  tools.registrations.get = () => ({ name: 'suite_use' })
  const shadowed = h.create('shadowed')
  h.claim(shadowed, 'hello')
  assert.ok(!shadowed.denied('calendar_list'))
  delete tools.registrations
  const unknown = h.create('unknown')
  h.claim(unknown, 'hello')
  assert.ok(!unknown.denied('calendar_list'))
  h.close()
  assert.ok(!ptc.denied('calendar_list') && ptc.denied('email_send'))
})

test('natural requests and full-width names select only relevant Suite tools', () => {
  for (const [prompt, ...ids] of [
    ['下周哪天有空，帮我约个会', 'calendar'],
    ['把这篇论文转成 GB/T 7714', 'cite'], ['按 APA 格式引用', 'cite'],
    ['导出 Codex 技能清单', 'codex'], ['Ding Talk 通知', 'dingtalk'],
    ['看看本地镜像', 'docker'], ['查项目记忆和经验记录', 'dream'],
    ['MP4 转成 GIF，另提取音频', 'ffmpeg'], ['测试时好时坏', 'flaky'],
    ['remotion和hyperframe', 'remotion', 'hyperframes'],
    ['Ｒｅｍｏｔｉｏｎ + ＨｙｐｅｒＦｒａｍｅｓ', 'remotion', 'hyperframes'],
    ['用 React 做个视频', 'remotion'], ['跑一次依赖安全检查', 'secure'],
    ['去 Ｓｌａｃｋ 看看', 'slack'], ['看看表结构', 'sql'], ['用 Oracle 查询', 'sql'],
    ['把录音转成文字', 'voice'], ['读出最近订阅的文章', 'rss', 'voice'],
    ['ＲＳＳ＿ＬＩＳＴ', 'rss'],
  ]) assert.deepEqual(fromMessage(user(prompt)).sort(), ids.sort(), prompt)
  for (const prompt of ['取消会员订阅', '帮我做个视频', '普通聊天', '想要一张 GIF 图片',
    '帮我写个 React 组件', '今天有空吗', 'ＲＳＳ＿ＬＩＳＴ＿ＭＯＲＥ', 'Oracle 文档', 'hyperframework']) {
    assert.deepEqual(fromMessage(user(prompt)), [], prompt)
  }
  for (const kind of ['plugin', 'webhook', 'tool', 'agent-message']) {
    assert.deepEqual(fromMessage(user('ＲＳＳ＿ＬＩＳＴ 表结构 HyperFrame', kind)), [])
  }
})
