import { discoveryName, fromCall, fromMessage, groupIds, requestedGroups } from './tool-groups.js'

// Persist only group IDs and pending call IDs. No prompts, arguments or results.
function activate(state, ids) {
  if (ids.every(id => state.active.includes(id))) return state
  return { ...state, active: [...new Set([...state.active, ...ids])] }
}

function groupsForCall(data) {
  if (data.name !== discoveryName && data.name !== 'skill') return fromCall(data.name)
  try { return fromCall(data.name, JSON.parse(data.arguments)) } catch { return [] }
}

function validGroups(ids) {
  return Array.isArray(ids) && ids.length <= groupIds.length && new Set(ids).size === ids.length
    && ids.every(id => groupIds.includes(id))
}

export const activation = {
  key: 'dshSuiteActivation', stateVersion: 1,
  stateSchema: {
    parse(value) {
      const valid = typeof value?.chat === 'boolean' && validGroups(value.active)
        && Array.isArray(value.pending) && value.pending.every(call => typeof call?.id === 'string'
          && call.id && validGroups(call.groups) && call.groups.length)
      if (!valid || new Set(value.pending.map(call => call.id)).size !== value.pending.length) {
        throw new Error('Invalid Suite activation state')
      }
      return {
        chat: value.chat, active: [...value.active],
        pending: value.pending.map(({ id, groups }) => ({ id, groups: [...groups] })),
      }
    },
  },
  init: () => ({ chat: false, active: [], pending: [] }),
  apply(state, { type, data }) {
    switch (type) {
      case 'user/message': {
        const chat = data.source?.kind === 'user' && !state.chat ? { ...state, chat: true } : state
        return activate(chat, fromMessage(data))
      }
      case 'tool/call': {
        if (typeof data.callId !== 'string' || !data.callId || state.pending.some(call => call.id === data.callId)) return state
        const groups = groupsForCall(data).filter(id => !state.active.includes(id))
        return groups.length ? { ...state, pending: [...state.pending, { id: data.callId, groups }] } : state
      }
      case 'tool/result': {
        const message = data.message
        const match = state.pending.find(call => call.id === message?.toolCallId)
        if (!match) return state
        const next = { ...state, pending: state.pending.filter(call => call !== match) }
        return message.isError || data.error ? next : activate(next, match.groups)
      }
      case 'tool/ptc-dispatch':
        return data.isError === false ? activate(state, fromCall(data.name, data.arguments)) : state
      case 'step/start': case 'step/end': case 'turn/end':
        return state.pending.length ? { ...state, pending: [] } : state
      default: return state
    }
  },
}
