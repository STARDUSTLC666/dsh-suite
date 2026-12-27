import { activation } from './activation.js'
import { discoveryName, fromMessage, groups, groupIds, requestedGroups } from './tool-groups.js'

export const name = 'suite-on-demand'
export const inject = ['tools']

function discoveryTool() {
  return {
    name: discoveryName,
    description: '需要未显示的工具时选择一组或多组，下一步继续。Request missing Suite tools for this chat, then call them in the next step. '
      + groups.map(group => `${group.id} (${group.label})`).join(', ') + '. PPT uses skill dsh-ppt.',
    parameters: {
      type: 'object', additionalProperties: false, required: ['groups'],
      properties: { groups: { type: 'array', items: { type: 'string', enum: groupIds } } },
    },
    output: {
      schema: {
        type: 'object', additionalProperties: false, required: ['requested', 'next'],
        properties: { requested: { type: 'array', items: { type: 'string' } }, next: { type: 'string' } },
      },
      render: (_args, value) => [{ type: 'text', text: `${value.requested.join(', ')}. ${value.next}` }],
    },
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      exec?.signal?.throwIfAborted()
      const requested = requestedGroups(args?.groups)
      if (!requested.length) throw new Error(`Choose one or more Suite groups from ${groupIds.join(', ')}`)
      if (!exec?.agent) throw new Error('suite_use requires a chat session')
      return { requested, next: 'Continue on the next step using the tools offered by the host. Normal permissions still apply.' }
    },
  }
}

// The host captures tools before pre-step middleware. A claimed human message can
// expand this step. Only committed session events survive cancellation and resume.
export async function installRouting(ctx) {
  const { tools, agents, sessionProjections } = ctx
  const list = tools.definitions ?? tools.getAll
  const discovery = discoveryTool()
  if (!list || !tools.get || !tools.register || !tools.restrict || !sessionProjections?.register || tools.get(discovery.name)) return
  const projection = await sessionProjections.register(activation)
  if (!projection?.stateOf || tools.get(discovery.name)) return
  tools.register(discovery)

  const masks = new Map()
  const claimed = new WeakMap()
  let revision = 0
  ctx.on('tools/change', () => { revision++ })
  function release(agent) {
    const mask = masks.get(agent)
    masks.delete(agent)
    mask?.dispose?.()
  }
  function sync(agent) {
    try {
      const state = projection.stateOf(agent.session)
      const pending = claimed.get(agent)
      if (!state.chat && !pending) return release(agent)
      const active = new Set([...state.active, ...(pending ?? [])])
      const key = [...active].sort().join(',')
      const previous = masks.get(agent)
      if (previous?.key === key && previous.revision === revision) return
      // Never filter an agent whose own preset or parent disabled the discovery route.
      let route = tools.get(discovery.name, agent)
      // DSH 0.3's PTC root exposes run_code alone. Its included registry resolves
      // the actual binding after scope restrictions and shadowing.
      if (route === undefined && typeof tools.setRoot === 'function' && tools.get('run_code', agent)) {
        route = tools.registrations?.get?.(discovery.name, agent)
      }
      if (route !== discovery) return release(agent)
      const registered = new Set(list.call(tools).map(tool => tool.name))
      const deny = groups.flatMap(group => active.has(group.id) ? [] : group.tools.filter(name => registered.has(name)))
      const filter = deny.join(',')
      if (previous?.filter !== filter) {
        const dispose = deny.length ? agent.ctx.tools.restrict({ deny }) : undefined
        previous?.dispose?.()
        masks.set(agent, { key, filter, dispose, revision })
      } else {
        Object.assign(previous, { key, revision })
      }
    } catch {
      // A host without scoped masking keeps the original registrations.
      release(agent)
      ctx.logger?.warn?.('Suite on-demand routing unavailable for this agent. Keeping the full tool list.')
    }
  }
  ctx.effect(() => () => { for (const agent of masks.keys()) release(agent) })
  ctx.on('agent/created', ({ agent }) => { sync(agent) })
  ctx.on('agent/disposed', ({ agent }) => { claimed.delete(agent); release(agent) })
  ctx.on('agent/inbox/claimed', ({ agent, message }) => {
    if (message.source?.kind !== 'user') return
    const pending = claimed.get(agent) ?? new Set()
    for (const id of fromMessage(message)) pending.add(id)
    claimed.set(agent, pending)
    sync(agent)
  })
  ctx.on('session/event', (session, event) => {
    if (event.type !== 'step/end' && event.type !== 'turn/end') return
    const agent = agents.get(session.id)
    if (agent?.session !== session) return
    claimed.delete(agent)
    sync(agent)
  })
  for (const agent of agents.list()) if (agent.status === 'idle') sync(agent)
}

export function apply(ctx) {
  // Workbench-only profiles and older hosts do not need the session services.
  ctx.inject?.(['tools', 'agents', 'sessionProjections'], installRouting)
}
