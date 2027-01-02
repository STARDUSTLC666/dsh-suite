// Only these exact Suite names participate. New tools stay visible until classified.
// PPT owns its own skill-based admission. Minimal PTC supplies a preset, not a tool group.
function group(id, label, match, suffixes, skills = []) {
  return { id, label, match, skills, tools: suffixes.split(' ').map(suffix => `${id}_${suffix}`) }
}

export const groups = [
  group('calendar', '日历 / events', /日历|日程|会议安排|空闲时段|约会|约个会|安排(?:一场|个|一次)?会议|哪(?:天|个时段)有空|\b(?:calendars?|caldav|appointments?|(?:schedule|book) a meeting|free slots?)\b/i,
    'create delete find_time health list search update'),
  group('cite', '引文 / references', /引文|引用格式|参考文献|文献库|查文献|文献引用|论文引用|\bgb\s*\/?\s*t\s*7714\b|\b(?:apa|ieee|mla|chicago)\b.{0,10}(?:文献|格式|引用|citations?|references?)|\b(?:cite|citations?|bibtex|crossref|doi)\b/i,
    'batch bibtex check format health lookup'),
  group('codex', 'Codex 移植 / port skills', /(?:移植|导入|迁移).{0,15}codex|codex.{0,15}(?:移植|导入|迁移|技能|port|skills?)|\bdsh-codex-port\b/i,
    'health list port status'),
  group('dingtalk', '钉钉 / DingTalk', /钉钉|\bding[ -]?talk\b/i, 'health notify text'),
  group('docker', '容器 / containers', /容器|镜像列表|本地镜像|拉取镜像|\b(?:docker|containers?)\b/i,
    'exec health images inspect logs manage ps'),
  group('dream', '记忆 / memory', /做梦|梦境|回忆|记忆库|经验库|复盘|项目记忆|经验记录|保存经验|\b(?:dream|recall)\b/i,
    'bridge context digest health journal learn recall review save', ['dream-protocol']),
  group('email', '邮件 / mail', /邮件|邮箱|收件箱|发信|收信|回信|\b(?:e-?mails?|mail|mailbox|inbox|imap|pop3|smtp|gmail|outlook)\b/i,
    'attachment draft folder_create folder_delete folder_purge folder_rename folders health list mark read reply schedule search send watch'),
  group('ffmpeg', '音视频 / media', /视频剪辑|剪辑|截取视频|提取字幕|抽帧|转码|压缩视频|合并视频|提取(?:音频|音轨)|(?:视频|\bmp4\b).{0,12}(?:转|导出|生成).{0,4}(?:gif|动图)|\b(?:ffmpeg|ffprobe|transcode|subtitles?)\b/i,
    'adjust concat cut encode extract frames gif health probe storyboard subtitle'),
  group('flaky', '不稳定测试 / flaky tests', /不稳定测试|偶发失败|测试隔离|(?:用例|测试).{0,10}(?:时好时坏|不稳定|偶发|间歇性失败)|\b(?:flaky|flakefinder)\b/i,
    'clear detect health history quarantine report'),
  group('hyperframes', '视频 / HyperFrames', /\bhyper[ -]?frames?\b/i, 'health project render',
    'embedded-captions faceless-explainer figma general-video hyperframes hyperframes-animation hyperframes-audio hyperframes-cli hyperframes-core hyperframes-creative hyperframes-keyframes hyperframes-registry hyperframes-studio media-use motion-graphics music-to-video pr-to-video product-launch-video remotion-to-hyperframes reverse-any-video slideshow style-sampling talking-head-recut'.split(' ')),
  group('remotion', '视频 / Remotion', /\bremotion\b|\breact\b.{0,8}(?:做|制作|渲染|生成|导出).{0,4}(?:短片|视频)|\breact videos?\b/i, 'health project render',
    'remotion-best-practices remotion-captions remotion-create remotion-docs remotion-interactivity remotion-license remotion-maps remotion-markup remotion-multimedia remotion-render remotion-saas remotion-studio remotion-upgrade'.split(' ')),
  group('rss', '订阅 / feeds', /订阅源|订阅列表|我的订阅|订阅的?(?:文章|博客|站点)|订阅更新|\b(?:rss|atom feed|opml|news feeds?)\b/i,
    'add check fetch health list opml_export opml_import remove search'),
  group('secure', '代码安全 / code review', /代码安全|安全审查|依赖安全检查|依赖审计|安全扫描|\b(?:dsh-code-security|sarif|code security)\b/i,
    'baseline deps diff export fix_verify health policy_set policy_show report scan'),
  group('slack', 'Slack 消息', /\bslack\b/i, 'channels health history inbox notify react reply thread upload'),
  group('sql', '数据库 / databases', /数据库|数据表|表结构|建表语句|\boracle\b.{0,10}(?:查询|连接|表|query|schema)|\b(?:sql|sqlite|mysql|postgres(?:ql)?|databases?)\b/i,
    'exec health list query schema stats'),
  group('voice', '语音 / speech', /语音|听写|配音|朗读|转写|转录|播客|音色|(?:录音|音频|声音)转(?:成)?文字|读出(?:来|这|最近|今天)|\b(?:voice|tts|stt|asr|speech|transcri(?:be|ption)|podcasts?)\b/i,
    'health list prefs preview stt tts', ['voice-workflow']),
]

export const groupIds = groups.map(group => group.id)
export const toolGroup = new Map(groups.flatMap(group => group.tools.map(name => [name, group.id])))
const skillGroup = new Map(groups.flatMap(group => group.skills.map(name => [name, group.id])))
export const discoveryName = 'suite_use'

export function requestedGroups(input) {
  if (!Array.isArray(input) || !input.length || input.length > groups.length || !Array.from(input).every(id => groupIds.includes(id))) return []
  return [...new Set(input)]
}

export function fromMessage(message) {
  const source = message?.source
  if (source?.kind === 'skill-invocation') return fromCall('skill', { name: source.name })
  if (source?.kind !== 'user' || !Array.isArray(message.content)) return []
  const result = new Set()
  for (const block of message.content) {
    if (block?.type !== 'text' || typeof block.text !== 'string') continue
    // Fold only full-width ASCII. Keep the actual message, identifiers and arguments intact.
    const text = block.text.replace(/[\uff01-\uff5e]/g, char => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
    for (const group of groups) if (group.match.test(text)) result.add(group.id)
    for (const token of text.matchAll(/\b[a-z]+_[a-z_]+\b/gi)) {
      const id = toolGroup.get(token[0].toLowerCase())
      if (id) result.add(id)
    }
  }
  return [...result]
}

export function fromCall(name, args) {
  if (name === discoveryName) return requestedGroups(args?.groups)
  const id = name === 'skill' ? skillGroup.get(args?.name) : toolGroup.get(name)
  return id ? [id] : []
}
