# 更新记录

## 0.17.4 (2027-01-02)

- 说“读出最近订阅的文章”时，第一步就能看到 RSS 和语音工具。支持 HyperFrame 单数写法、全角英文和更多常用表达。继续沿用当前会话的工具范围和审批规则。
- [PPT 1.3.7](https://github.com/STARDUSTLC666/dsh-ppt/releases/tag/v1.3.7) 的全选仅作用于当前搜索结果。[Remotion 0.15.1](https://github.com/STARDUSTLC666/dsh-remotion/releases/tag/v0.15.1) 与 [HyperFrames 0.15.6](https://github.com/STARDUSTLC666/dsh-hyperframes/releases/tag/v0.15.6) 在移动归档前核对选定的工程和版本，保留其他工程。
- [RSS 0.15.3](https://github.com/STARDUSTLC666/dsh-rss/releases/tag/v0.15.3) 支持跨名称、分类、语言组合查找。[语音 0.12.3](https://github.com/STARDUSTLC666/dsh-voice/releases/tag/v0.12.3) 可同时按发音人、性别和场景搜索。其余 13 个组件版本不变。
- On-demand tools now recognize common requests, the singular HyperFrame spelling and full-width names on the first step. Session scope and approvals are unchanged.
- PPT selects visible matches only. Remotion and HyperFrames check the reviewed archive list before moving projects. RSS and Voice accept multi-field searches. The other 13 components keep their previous versions.

## 0.17.3 (2027-01-02)

- 套件内的[邮件插件升级至 1.7.0](https://github.com/STARDUSTLC666/dsh-email/releases/tag/v1.7.0)。添加账号时，单位自建邮箱选 Exchange（EWS），微软国际公有云的工作或学校邮箱选 Microsoft 365（Graph）。Graph 默认只读，修改或发信需重新授权。已有账号和草稿无需迁移。其他 17 个组件的版本不变。
- Exchange 目前已通过模拟邮箱测试，欢迎使用获授权的测试账号，在 [dsh-email #73](https://github.com/STARDUSTLC666/dsh-email/issues/73) 反馈版本、操作步骤和脱敏错误码。请勿公开账号、凭据、内部地址、原始日志或邮件内容。
- Email 1.7.0 adds on-premises Exchange (EWS) and Microsoft 365 (Graph) for work or school mailboxes. Graph starts read-only. Existing accounts and drafts need no migration. The other 17 components are unchanged.
- Exchange testing has used simulated mailboxes. Please share steps and redacted error codes from authorized test accounts in [dsh-email #73](https://github.com/STARDUSTLC666/dsh-email/issues/73).

## 0.17.2 (2027-01-02)

- 邮件 [1.6.0](https://github.com/STARDUSTLC666/dsh-email/releases/tag/v1.6.0) 支持在回复草稿中预览和采用 AI 润色建议，保留引用原文。修复定时邮件获批后无法读取工作区附件的问题。
- SQL [0.10.2](https://github.com/STARDUSTLC666/dsh-sql/releases/tag/v0.10.2) 加快长查询的只读检查和批量写入审批摘要生成。代码安全 [0.11.1](https://github.com/STARDUSTLC666/dsh-code-security/releases/tag/v0.11.1) 新增俄语工作台、诊断和工具说明。
- Email 1.6.0 previews suggested edits to reply drafts, preserves quoted text and fixes access to approved workspace attachments in scheduled messages.
- SQL 0.10.2 speeds up read checks and approval summaries for large statements. Code Security 0.11.1 adds Russian translations for the workbench, diagnostics and tool descriptions. The other 15 component versions are unchanged.

## 0.17.1 (2026-12-29)

- 固定使用 dsh-hyperframes 0.15.5 与 dsh-remotion 0.15.0。两个视频工作台共用工程修订检查、下载校验和任务取消逻辑，安装与渲染环境仍然独立。
- Pin dsh-hyperframes 0.15.5 and dsh-remotion 0.15.0. Both video workbenches now share revision checks, download verification and cancellation behavior while keeping independent runtimes.

## 0.17.0 (2026-12-29)

- 18 个组件均使用 dsh-updates 0.2.14。支持按包名筛选的宿主只在受管插件中检查更新，安装和恢复时只查询目标包。旧宿主仍可在返回全部列表后进行本地筛选。见 [#3](https://github.com/STARDUSTLC666/dsh-suite/issues/3)。
- 修复 DSH 0.4.0-rc.1 挂载极简 PTC 预设时引用已移除模块的问题，套件和单装预设保持一致。
- 邮件 1.5.0 可设置 1–300 份本地草稿，默认 50。SQL 0.10.1 新增可选 Oracle Thin 支持和俄语界面。Oracle 用户需另装驱动。
- All 18 components now use dsh-updates 0.2.14. On compatible hosts, periodic checks request only managed bundles and install checks request one bundle. Older hosts retain local filtering.
- Use the same compatible Minimal PTC preset in the suite and standalone plugin on DSH 0.4.0-rc.1.
- Email 1.5.0 adds a configurable draft limit (1–300, default 50). SQL 0.10.1 adds optional Oracle Thin support and a Russian interface. Oracle users install the driver separately.

## 0.16.8 (2026-12-27)

- 18 个组件全部使用兼容 Cordis 4.1 和 4.2 的更新组件，修复 DSH 0.3.0-rc.3 启动时访问未注入 root 的问题。包括邮件 1.4.2、演示文稿 1.3.5 和 HyperFrames 0.15.3。
- Pin all 18 components to builds with the Cordis root fix for host and browser startup.
- 修复 DSH 0.3 的 PTC 会话首次加载时提前出现未选择工具组的问题。
- Keep unselected tool groups out of the initial DSH 0.3 PTC session.

## 0.16.7 (2026-12-13)

- 更新 Cite 引文库至 0.15.0。文本和 BibTeX 默认按勾选范围导出，完整备份单独列出。窄屏打开列表，导入可核对重复数。其余 17 个插件版本保持不变。
- Cite 0.15.0 exports checked references by default for text and BibTeX. Full backups have a separate control. Narrow panels open in List and imports summarize duplicates. The other 17 plugin versions are unchanged.

## 0.16.6 (2026-12-13)

- 更新 Remotion 0.14.0 和 HyperFrames 0.15.0。可从模板开始，查看与导出一致的图文布局、检查每张图的字幕，并在导出前修正轮播时长。其余 16 个插件版本保持不变。
- Remotion 0.14.0 and HyperFrames 0.15.0 add visual template selection, shared preview and export layout settings, caption checks and a quick fix for short slide durations. The other 16 plugin versions are unchanged.

## 0.16.5 (2026-12-13)

- 日历更新至 0.22.0，点「+N」可查看当天全部日程，支持在当前视图搜索标题和地点。窄屏月历显示日程数量，周视图定位到选中日。其余 17 个插件版本保持不变。
- Calendar 0.22.0 opens the full day from +N and searches visible events by title or location. Narrow month grids show event counts, and Week view scrolls to the selected date. The other 17 plugins keep their versions.

## 0.16.4 (2026-12-13)

- 邮件 1.2.1 支持按收件人、正文摘要和修改时间区分同名草稿，并恢复部分 Web 版本的邮件和草稿勾选框。
- RSS 0.15.0 在订阅后直接显示近期文章。阅读器可切换上下篇、查看进度和原地重试。其他 16 个插件版本保持不变。
- Email 1.2.1 distinguishes drafts with matching subjects and restores hidden checkboxes. RSS 0.15.0 shows headlines as soon as a subscription is saved, with article navigation, progress and retry in the reader. The other 16 components keep their versions.

## 0.16.3 (2026-12-13)

- 邮件更新至 1.2.0。新用户可直接添加邮箱或进入本地通讯录。没有账号时打开收件箱不再报错。
- 语音更新至 0.12.0。人设和音色可以一起筛选，支持试听、暂停和继续播放。进入试配台时保留台词，使用所选人设的语速和音调。其他 16 个组件版本不变。
- Email 1.2.0 opens account setup or local contacts on a fresh profile. Voice 0.12.0 lets you filter voices and personas together, pause and resume auditions, and apply a preset without replacing the script. The other 16 components keep their versions.

## 0.16.2 (2026-12-13)

- 演示文稿升级至 1.3.0。新建时可预览 24 套主题，窄屏也能编辑、保存和导出。新版优化封面、连续指标页和要点回顾，并修复回导时指标散成列表、页码混入正文的问题。
- 其余 17 个组件版本不变。PPT 工具仍按会话加载，套件继续统一更新。
- Update dsh-ppt to 1.3.0 with 24 theme previews, narrow-screen editing, editable covers and a new recap layout. Reimporting a deck preserves metric groups and omits repeated titles and page numbers.
- The other 17 components keep their versions. PPT tools still load per conversation and Suite remains the single update target.

## 0.16.1 (2026-12-12)

- 同步 16 个组件，保留 Email 1.1.4 和 RSS 0.14.0。修复 SQLite 表和生成列缺失、语音分段误拆数字、日历草稿取消、DOI 链接和清缓存后旧请求回写问题。更新检查可独立取消。单独安装的插件独立更新，套件中的组件仍随整包升级。
- PPT 1.2.3 的 13 个工具只在加载技能的会话中注册。验收分别核对初始清单和加载后的完整工具名，避免把未启用误认为功能缺失。
- Sync 16 components and keep Email 1.1.4 and RSS 0.14.0. Fix SQLite catalog omissions, speech segmentation, cancelled calendar drafts, DOI normalization and cache invalidation. Standalone update checks are cancellable per plugin; Suite keeps its single update target.
- Verify all 13 session-scoped PPT tools after skill activation, separately from the startup inventory.

## 0.16.0 (2026-12-12)

- 新对话按需展示 16 组工具，支持原生调用、PTC 和会话恢复。关闭 suite-on-demand 可恢复原列表。
- Show 16 tool groups on demand in native and PTC chats, with session restoration and a full-list opt-out.

- 同步 Email 1.1.4 的可选 OAuth2 加密和保留未读功能、RSS 0.14.0 的全量刷新、文章缓存与站内阅读；推荐目录和原文入口仍可用。
- Pin Email 1.1.4 and RSS 0.14.0 for optional OAuth2 encryption, markRead control, feed refresh, cached headlines and an in-app reader without removing the catalog or external links.

## 0.15.11 (2026-12-11)

- FFmpeg 更新至 0.7.23。可以把 MP4 内嵌文本字幕导出为 SRT、WebVTT 或 ASS。剪辑结果显示成片实测时长，字幕提取失败或取消时会保留原有输出文件。
- Updated FFmpeg to 0.7.23. Export embedded MP4 text subtitles as SRT, WebVTT or ASS. Cuts report the measured output duration. Failed or cancelled subtitle extractions preserve existing output files.

## 0.15.10 (2026-12-03)

- 日历更新至 0.21.13：支持逐个日历筛选，手机侧栏和议程改为单列，其他工作台加载主题后日历按钮仍保持触控尺寸。Cite 升至 0.14.0，修正五种引文格式；PPT 升至 1.1.5，聊天按需加载 PPT 工具。
- Pin Calendar 0.21.13, Cite 0.14.0 and PPT 1.1.5. Calendar keeps its larger touch targets alongside other workbenches. The other 15 components and the minimum DSH version are unchanged.

## 0.15.9 (2026-12-03)

- 邮件更新至 1.1.1，包含 Outlook 浏览器登录与 rc.1 独立安装支持。Remotion 更新至 0.13.8，HyperFrames 更新至 0.14.9，两者的导演台字幕、预览等待和工程校验保持一致。Suite 本身仍要求 DSH `>=0.2.2-rc.3`。
- Pin Email 1.1.1, Remotion 0.13.8 and HyperFrames 0.14.9. Email and Remotion support standalone installation on DSH rc.1; the Suite host requirement is unchanged.

## 0.15.8 (2026-11-30)

- 日历升级至 0.21.10，按日期排列议程，完善只读日历的详情和写入入口。
- 邮件升级至 1.0.4，让组合包的更新页显示实际安装版本。
- Pin Calendar 0.21.10 for chronological agenda groups and read-only controls, and Email 1.0.4 for the correct version in the update panel.

## 0.15.7 (2026-11-30)

- 邮件插件升级至 1.0.3。附件上传结果不确定时，草稿编辑器会刷新并恢复服务端已提交的附件与版本号，便于核对后手动重试。
- Update Email to 1.0.3. When an attachment upload has an ambiguous result, refresh the draft editor with server-committed attachments and revision so users can review before retrying.

## 0.15.6 (2026-11-30)

- 邮件插件升级至 1.0.2，新增可选的 IMAP 已发送副本，预览发送或添加附件时自动保存编辑；副本保存失败仍保留 SMTP 提交回执，避免误重发。
- Update Email to 1.0.2 for optional IMAP Sent copies and automatic saves before send review or attachment upload. Retain accepted SMTP receipts when saving a copy fails, preventing accidental resends.

## 0.15.5 (2026-11-29)

- 日历插件升级至 0.21.9。管理员可以用密码文件配置 CalDAV，轮换文件后下次访问日历即生效。
- Update Calendar to 0.21.9 for file-backed CalDAV passwords and credential rotation on the next calendar request.

## 0.15.4 (2026-11-29)

- 演示文稿插件升级到 1.1.4，可在 Harness 对话中将 LaTeX 论文或 Beamer 课件转成可编辑的 PPT。
- Update the PPT plugin to 1.1.4 for conversation-based LaTeX paper and Beamer import.

## 0.15.3 (2026-11-29)

- 演示文稿插件升级至 1.1.3，修复幻灯片总览中删除图标的对齐。
- Update the PPT plugin to 1.1.3 to align the delete icon in the slide overview.

## 0.15.2 (2026-11-28)

- 演示文稿插件升级到 1.1.2，可直接从总览删除单页并撤销。
- Update the PPT workbench to 1.1.2 for per-slide deletion and undo in the overview.

## 0.15.1 (2026-11-28)

- 升级日历至 0.21.8、HyperFrames 至 0.14.6、Remotion 至 0.13.6，包含窄屏工具栏修复和 HyperFrames 中文视频导出修复。
- Update Calendar to 0.21.8, HyperFrames to 0.14.6 and Remotion to 0.13.6 for narrow-screen controls and Chinese video export in HyperFrames.

## 0.15.0 (2026-11-28)

- 同步 18 个内置组件。RSS 支持逐源 SOCKS5 代理，Slack 可由新收件消息唤醒指定任务，Voice 保留长文分段边界的完整字符，FFmpeg 修正无效平均帧率的回退。
- 更新组件保留最新检查结果。Email 从 0.33.3 升至 1.0.1，PPT 从 0.36.1 升至 1.1.1。
- Sync all 18 bundled components, including per-feed RSS proxies, optional Slack inbox triggers, Unicode-safe speech chunks and accurate fallback frame rates. Plugin update controls retain newer status when polls finish out of order.

## 0.14.7 (2026-11-26)

- 精确升级 `dsh-slack` 从 `0.5.8` 至 `0.6.1`：新增 4 个交互工具（`slack_history`、`slack_thread`、`slack_upload`、`slack_react`）与 `slack_health({ verify: true })` 在线鉴权，原生 `MarkdownBlock` 渲染（超长/`invalid_blocks` 自动降级纯文本），一键 `slack-app-manifest.yaml`，强化代理与二进制 `FormData` 传输、Socket Mode 卸载中止/防误连/自身消息自动过滤与收件箱规范去重，并通过真实 Slack 工作区全链路验收；其余 17 个组件保持 `0.14.6` 已验证版本。
- Pin `dsh-slack` from `0.5.8` to `0.6.1`: add four new tools (`slack_history`, `slack_thread`, `slack_upload`, `slack_react`) plus online `slack_health({ verify: true })`, native `MarkdownBlock` rendering with automatic plain-text fallback, one-click `slack-app-manifest.yaml`, hardened proxy/binary `FormData` transport, Socket Mode abort/fail-closed/self-filter & canonical inbox deduplication, and live Slack workspace end-to-end verification; remaining 17 components stay at their `0.14.6` pins.

## 0.14.6 (2026-11-25)

- 精确升级 Calendar 0.21.6、Cite 0.12.5、Code Security 0.10.4、Codex Port 0.4.24、DingTalk 0.4.9、Email 0.33.3、Minimal PTC 0.6.24 与 Voice 0.11.4。
- 同步个人设置、文献库、扫描策略与记录、旧联系人迁移的有界读取与文件身份校验，修复策略 glob 字面字符匹配，并限制 Git diff 解析、技能复制、PTC 输出与 TTS 响应大小；发送前校验钉钉 webhook。
- Pin Calendar 0.21.6, Cite 0.12.5, Code Security 0.10.4, Codex Port 0.4.24, DingTalk 0.4.9, Email 0.33.3, Minimal PTC 0.6.24 and Voice 0.11.4.
- Sync bounded reads and file identity checks for personal settings, citation libraries, scan policies/state and legacy contacts; fix literal policy globs, cap Git diff parsing, skill copies, PTC output and TTS responses, and validate DingTalk webhooks before sending.

## 0.14.5 (2026-11-25)

- 精确升级 Email 0.33.2、SQL 0.9.4 与 Cite 0.12.4，同步邮件设置凭据会话引用与 URI 诊断脱敏、SQL 旧设置路由宿主认证，以及文献解析和 Crossref 补全任务的并发预留与卸载保护。
- Pin Email 0.33.2, SQL 0.9.4 and Cite 0.12.4 for opaque email settings references and URI credential redaction, host authentication on legacy SQL settings routes, and parser/Crossref job reservations with disposal guards.

## 0.14.4 (2026-11-25)

- 精确升级 9 个组件补丁：Code Security 0.10.3、Codex Port 0.4.23、Dream 0.19.3、Docker 0.5.24、Flakefinder 0.5.2、Cite 0.12.3、HyperFrames 0.14.4、Remotion 0.13.4 与 SQL 0.9.3。
- 同步扫描文件身份和目录遍历边界、技能元数据与日记的有界读取、测试报告大小限制、Docker 输出完整性，以及健康检查和预览响应体释放修复。
- SQLite 查询改为独立进程执行，超时和取消可终止长查询并保持宿主响应；宿主异常退出时回收数据库进程，防止遗留查询。
- Sync nine component patches for bounded scans and reads, reporter size limits, complete Docker output, and health/preview response cleanup.
- Run SQLite outside the host event loop so timeouts and cancellation stop long queries; reclaim the database process when its host exits unexpectedly.

## 0.14.3 (2026-11-23)

- 同步 Calendar 0.21.3，恢复 Harness 0.2.3 Alpha 的日历连接、ICS 导入和智能草稿请求。
- Sync Calendar 0.21.3 to restore connection, ICS import and Smart Draft requests on Harness 0.2.3 Alpha.

## 0.14.2 (2026-11-23)

- 同步全部 18 个内置插件。Dream 在新宿主中恢复已鉴权的经验、日记和规则记录，Voice 首次引导稳定高亮对应标签，日历首次打开会先检查连接状态。
- 同步 SQL 的可视化连接设置、只读与脱敏选项；组合包保持独立插件的配置和显式更新设置。
- Synchronize all 18 bundled plugins, including authenticated Dream reads, stable Voice onboarding highlights and connection-first Calendar loading.
- Pick up the SQL connection settings UI, read-only safeguards and redaction controls while retaining opt-in updates.

## 0.14.1 (2026-11-22)

- **同步 `dsh-flakefinder` 至 0.5.0（偶发测试根因诊断引擎、弹性执行控制与工作区隔离闭环）**：修复混合 `stable-fail` + `flaky`（`passRuns=0`）判定掩盖与合成 `(crash)`/`(timeout)` 失败率、单轮超时容错并保留宿主取消信号、`lossy` 输出截断检测、层级 TAP 13 + YAML 诊断解析器（叶节点去重与跨并行稳定 ID）、JUnit XML 严格校验、Monorepo 向上查找 `node_modules` 及 `.venv`/`venv` 自动探测；新增报错指纹聚类与脱敏精简堆栈、每用例时间线（`✓/✗/⏱/S/-`）、通过/失败耗时对比、6 类根因模式画像、95% 置信度提示、`flaky_detect` 执行控制参数（`testName`、`mode` 早停、`concurrency`、`shuffle`/`seed`、`noCoverage`）与 `FrameworkAdapter` 注册表；按工作区独立存储历史（兼容 `scope=all`）、修复 `.flakefinder.json` 隔离匹配并保留首次 `since`、支持检测结果与隔离清单双向联动标注、`flaky_report` 高频不稳定 Top N 榜单与超期未复查提醒、富信息审批弹窗及工作区感知 `flaky_health` 自检。
- **Sync `dsh-flakefinder` to 0.5.0 (flaky root-cause diagnostics, resilient execution controls & workspace isolation)**: fixes mixed `stable-fail` + `flaky` (`passRuns=0`) verdict masking and synthetic `(crash)`/`(timeout)` rates, keeps per-run timeouts non-fatal while preserving host abort cancellation, detects `lossy` output truncation, upgrades to a hierarchical TAP 13 + YAML diagnostics parser with deterministic leaf IDs and strict JUnit XML validation, and adds upward monorepo `node_modules` + workspace `.venv`/`venv` auto-detection; adds secret-redacted error fingerprinting with compact stacks, per-test timelines, pass-vs-fail duration stats, 6 root-cause pattern heuristics, 95% confidence bounds, `flaky_detect` controls (`testName`, early-stop `mode`, `concurrency`, `shuffle`/`seed`, `noCoverage`), and the `FrameworkAdapter` registry; isolates history per workspace (`scope=all` compatible), fixes quarantine add/update matching while preserving original `since` and relative POSIX paths, cross-annotates `flaky_detect` with new/quarantined/clear-candidate items, adds Top-N hotspots and stale-quarantine warnings in `flaky_report`, enriches approval prompts, and makes `flaky_health` workspace-aware.
- 其余 17 个组件保持 `0.14.0` 已验证版本；组合包精确依赖与锁文件已更新并重新验收。

## 0.14.0 (2026-11-22)

- **同步 9 大原生侧边栏工作台「专属非换皮交互」v4 全面升级、交互式 `? 引导` 重构与中英文档/截图焕新**：精确升级 `@stardustlc/dsh-dream@0.19.0`、`dsh-email@0.32.0`、`dsh-cite@0.12.0`、`dsh-rss@0.12.0`、`dsh-code-security@0.10.0`、`dsh-hyperframes@0.14.0`、`dsh-remotion@0.13.0`、`dsh-ppt@0.36.0` 与 `dsh-calendar@0.21.0`；全部保留上游最新稳定性与功能提交及共享更新组件 `@stardustlc/dsh-updates@0.2.10`，并为每款工作台带来量身定制的交互范式（均保留一键切回经典视图）：
  - **Dream 记忆 (`@stardustlc/dsh-dream@0.19.0`)**：默认「叠卡」触感审阅台（3 层倾斜卡片堆叠、左右拖拽丢弃/采纳、`Space` 3D 翻面核验依据、Inbox Zero 进度条与浮动操作坞），同时保留 0.18.0 上游记忆特性。
  - **邮件 (`dsh-email@0.32.0`)**：默认「信桌」实体航空信件工作台（3 层叠加信笺卡片、火漆印与邮戳、翻面信封头、展开信纸全文与互动鲸鱼娘信使），同时保留 0.31.0 SQLite 联系人与文件夹未读数等上游能力。
  - **文献库 (`dsh-cite@0.12.0`)**：默认「星图」空间引文星座画布（可拖拽论文星体节点、实时 SVG 连线、悬浮卡片盒 HUD、IEEE 引文格式与原子元数据编辑）。
  - **RSS (`dsh-rss@0.12.0`)**：默认「画报」非对称杂志排版阅读器（View Transitions 平滑展开/收起阅读抽屉、悬浮分类搜索条与一键 AI 日报提示词）。
  - **代码安全 (`dsh-code-security@0.10.0`)**：默认「仪器台」Braun/TE 陶瓷工业风安全仪（内嵌暗色 OLED 态势屏、可点击 24-LED 雷达矩阵、机械按键、代码显微镜与 `1280×800` 窄屏零重叠顶栏）。
  - **HyperFrames (`dsh-hyperframes@0.14.0`) 与 Remotion (`dsh-remotion@0.13.0`)**：默认「导演台」硬件风视频工作台（实时舞台监视器、24-LED 渲染矩阵、朱红色 `▶ 播放` 键、可拖拽多轨时间轴与完整技能包同步）。
  - **演示文稿 (`dsh-ppt@0.36.0`)**：在完整保留 `0.35.0` 上游全量能力基础上新增默认「灯箱总览」16:9 透光幻灯片排片桌（支持排序、复制、插入与点选单页精修）。
  - **日历 (`dsh-calendar@0.21.0`)**：新增「今日焦点条」（下一场日程倒计时、冲突提醒与快速新建）及 Bento / 悬浮 / 聚光 / 原生四态视图切换。
  - 9 大工作台同步更新 `? 引导` 聚光灯分步引导、`1440×900 @2x` 中英双语 README 实景截图与工作流图示。
- **Sync bespoke non-reskinning v4 UI overhauls, refreshed `? Tour` onboarding & bilingual docs across all 9 workbenches**: pin `@stardustlc/dsh-dream@0.19.0` (Tactile Triage Deck), `dsh-email@0.32.0` (airmail Letter Desk preserving `0.31.0` SQLite contacts/unread counts), `dsh-cite@0.12.0` (Spatial Citation Constellation + IEEE format & atomic metadata editing), `dsh-rss@0.12.0` (Editorial Zine Spread with View Transitions reader), `dsh-code-security@0.10.0` (Braun/TE OP-SEC Instrument Deck with 24-LED Radar Matrix & `1280×800` zero-overlap header), `dsh-hyperframes@0.14.0` & `dsh-remotion@0.13.0` (Director's Deck with Live Stage Monitor & scrubbable hardware timeline), `dsh-ppt@0.36.0` (illuminated 16:9 Slide Lightbox layered cleanly atop `0.35.0`), and `dsh-calendar@0.21.0` (Today Focus Ribbon & multi-layout switcher), all with updated Coachmark tours, refreshed `zh`/`en` screenshots, and `@stardustlc/dsh-updates@0.2.10`.
- 其余 9 个组件（含 `dsh-voice@0.11.0` 等）保持 `0.13.8` 已验证版本；组合包精确依赖与锁文件已更新并重新验收。

## 0.13.8 (2026-11-22)

- **同步 `dsh-voice` 至 0.11.0（许愿式语音工作流、全链路真机 E2E 验证 Edge TTS 修复与工作台视觉打磨）**：包含 0.10.8 以来修复微软 Edge ReadAloud `WS 1007`（`<sub alias>` / `<break>`）、对齐 51 个实测可用内置音色与 10 套人设、以及修复 React 19 `useId()` 含冒号 ID 引发 Voice Studio Coachmark 引导崩溃的稳定性升级；新增 `voice_tts` 6 大 `scene` 场景预设（`podcast`/`short-video`/`audiobook`/`briefing`/`story`/`dubbing` 及中文别名）、自然语言风格与方言模糊选声（`"深夜"`、`"纪录片"`、`"粤语男声"` 等）、`targetDurationSec` 目标时长自动校准、默认开启词边界安全的 `autoPronunciations` 技术发音词典、零依赖 XSS 严格转义的 `.player.html` HTML5 交互播放器（`createPlayer` / `playerOutput`）、缺 `ffmpeg` 时 `normalizeLoudness` 优雅降级、按场景精选试听 `voice_preview({ scene })`、第 6 个注册工具 `voice_prefs`（聊天框动口持久化记住非凭据创作偏好，校验工作区边界并遵守只读保护）以及 Voice Studio 搜索框与按钮图标视觉打磨。
- **Sync `dsh-voice` to 0.11.0 (Wish-Driven voice workflows, E2E-verified Edge TTS fixes & Voice Studio polish)**: bundles the live-verified Edge ReadAloud `WS 1007` fixes (`<sub alias>` / `<break>`), 51 live-verified built-in voices + 10 personas, and React 19 Coachmark selector crash fix from 0.10.8 alongside `voice_tts` high-level `scene` presets (`podcast`/`short-video`/`audiobook`/`briefing`/`story`/`dubbing` + Chinese aliases), fuzzy natural-language style & dialect resolution (`"深夜"`, `"纪录片"`, `"粤语男声"`, etc.), automatic `targetDurationSec` duration fitting, default word-boundary-safe `autoPronunciations` tech lexicon, zero-dependency XSS-escaped `.player.html` interactive HTML5 player (`createPlayer` / `playerOutput`), graceful `normalizeLoudness` degradation without `ffmpeg`, curated `voice_preview({ scene })` auditions, the 6th registered tool `voice_prefs` (conversational non-credential preference persistence with workspace-bounded `referenceAudio` and read-only enforcement), and Voice Studio UI polish.
- 其余 17 个组件保持已验证版本；组合包的精确依赖锁定已更新并重新验收。

## 0.13.7 (2026-11-21)

- 升级 dsh-code-security 至 0.9.7，修复窄侧栏中项目选择器挤压扫描操作、刷新和外观控件被裁切的问题，并使项目切换确认弹窗适配小视口。
- 18 个组件其余版本保持不变；组合包的精确依赖锁定已更新并重新验收。

## 0.13.6 (2026-11-21)

- 精确升级 dsh-remotion 至 0.12.8、dsh-hyperframes 至 0.13.8，同步内置官方技能、对应渲染运行时及桌面 CLI 适配。
- 同步已发布的 dsh-ppt 0.33.0，其技能私有版本与插件版本一致；其余 15 个组件保持已验证版本。
- 保留 18 个组件、现有工具入口和共享更新组件 0.2.10。

## 0.13.5 (2026-11-20)

- 精确升级 dsh-email 至 0.30.6，移除未通过宿主认证的旧 HTTP 设置与图片入口；其余 17 个组件版本保持已验证版本。
- 保留 18 个组件及官方认证通道，验证组合包在官方 Harness 的新 profile 中安装与加载。

## 0.13.4 (2026-11-20)

- 同步本轮 18 个组件的稳定性与性能修复，包含 PPT；所有组件精确锁定为已验证的正式发布版本。
- 使用共享更新组件 0.2.10，移除全局悬浮更新提醒，保留工作台内联和原生插件详情区的更新设置与草稿、忙碌保护。
- 保留独立插件的既有功能与 Suite 整包更新语义。

## 0.13.3 (2026-11-20)

- 同步 17 个非 PPT 组件的稳定性与安全修复：邮件诊断凭据脱敏、日历多集合 OAuth 刷新、Dream 中断日志恢复、工作区扫描边界、语音凭据缓存隔离、测试进程失败判定、Slack 取消与媒体流式下载。
- 修复 Voice 工具参数与官方宿主 Schema 子集不兼容的注册阻断，保留数值范围的运行时校验。
- 组件统一使用共享更新组件 0.2.9：取消在最终空闲检查中到达时阻止包操作，旧协调器等待活动任务结束后接管修复。
- PPT 保持现有正式版本 0.29.1，未纳入本轮修改或发布。其余组件精确锁定版本，独立安装包与 Suite 采用相同产物。
- 验证范围与限制见 docs/validation-2026-11-20-hardening.md。

## 0.13.2 (2026-11-20)

- 同步全部 18 个组件升级至 `@stardustlc/dsh-updates@0.2.7`：对话页热更新提醒浮卡新增无交互 15 秒自动收起、静默完成 6 秒自动收起，悬停/聚焦/展开记录或弹窗时暂停，关键报错与重启提示保持常驻。
- Sync `@stardustlc/dsh-updates@0.2.7` across all 18 components: auto-dismiss idle update reminders after 15s and silent complete cards after 6s while pausing on interaction and keeping critical errors or restart prompts pinned.

## 0.13.1 (2026-11-20)

- 同步全部 18 个组件升级至 `@stardustlc/dsh-updates@0.2.6`：包含真实 DSH + Chrome 端到端验收修复的浮卡避让、详情页/工作台挂载瞬时让位及 `package-moved` / 包管理器诊断文案。
- Sync `@stardustlc/dsh-updates@0.2.6` across all 18 components with E2E-verified floating Calendar FAB clearance, instant reminder yield on native detail/workbench mount, and localized `package-moved` / package-manager diagnostics.

## 0.13.0 (2026-11-18)

- **同步 9 大侧边栏工作台 UI v3 全面焕新（13 套明亮风格主题 + 8 套中英双语字体搭配，默认「幼圆等宽」`arcade`）**：同步 `dsh-email@0.29.0`、`dsh-calendar@0.19.0`、`dsh-cite@0.11.0`、`@stardustlc/dsh-dream@0.17.0`、`dsh-code-security@0.9.0`、`dsh-rss@0.11.0`、`dsh-hyperframes@0.13.0`、`dsh-remotion@0.12.0` 与 `dsh-ppt@0.25.0`；全工作台统一 48px 单行顶栏、滑动选项卡指示条、可拖拽分栏、主题微光骨架屏、行悬停快捷操作与精简更新底栏；新增第 13 套「铅字晨报（Gazette）」主题、Win98 白金高对比工具栏与独立「字 / Aa」字体切换器（支持 Windows 中宋+楷书、工程仿宋、画报黑、千禧新宋、思源书宋、现代思源黑及默认 `arcade` 幼圆等宽）。
- **Sync UI v3 across all 9 sidebar workbenches (13 bright style presets + 8 dual-layer Chinese/Latin font pairings, defaulting to `arcade` YouYuan Mono)**: update `dsh-email@0.29.0`, `dsh-calendar@0.19.0`, `dsh-cite@0.11.0`, `@stardustlc/dsh-dream@0.17.0`, `dsh-code-security@0.9.0`, `dsh-rss@0.11.0`, `dsh-hyperframes@0.13.0`, `dsh-remotion@0.12.0`, and `dsh-ppt@0.25.0` with unified 48px single-row headers, sliding tab indicators, resizable split panes, theme-tinted shimmer skeletons, row hover quick actions, calm update strips, the 13th `gazette` newsprint preset, high-contrast Win98 Platinum toolbar styling, and an independent `FontSwitcher` (`字` / `Aa`) defaulting to `arcade` YouYuan Mono.

## 0.12.10 (2026-11-18)

- 同步全部 18 个组件升级至 `@stardustlc/dsh-updates@0.2.5`：独立安装插件详情页底栏去重（保留组合包组件委派、工作台精简提示条与对话页热更新卡片），补齐 `bundle-in-use` 组合包占用提示说明，并在更新检查结果过期或远端版本变更时自动刷新元数据，彻底消除 `check-first` 卡顿。
- Sync `@stardustlc/dsh-updates@0.2.5` across all 18 components: deduplicate standalone native plugin detail footers while keeping Suite delegation, workbench strips, and in-chat reminder cards, surface clear `bundle-in-use` guidance, and automatically refresh expired update checks without `check-first` stalls.

## 0.12.9 (2026-11-18)

- **同步 `dsh-voice` 0.10.0（短视频卡拉 OK 字幕、有声书原生章节、视频直传转写与 Voice Studio 真·创作闭环）**：新增 `subtitleGranularity`（`sentence`/`clause`/`word`）与 `1080×1920` `.ass` 逐词卡拉 OK（`\kf`）导出；新增内联 `[pause:500ms]` 气口标记与 `pronunciations` 英文词边界保护；新增 Markdown 标题自动分章、原生 MP3 ID3v2.3 `CHAP`/`CTOC` 书签嵌入与 `chaptersOutput` 导出；支持 `voice_stt` 直接传入 `.mp4`/`.mkv`/`.mov`/`.avi` 视频文件自动抽轨转写、`subtitleInput` FFmpeg `atempo` 零漂移卡点配音、多段 VBR MP3 拼接 `Xing`/`Info` 剥离及 Edge TTS 保活连接池；Voice Studio 工作台新增 8 秒录音一键生成克隆角色（`saveCloneVoice`）、可视化多角色对话合成器（`synthesizeDialogue`）、工作区成品库（`workspaceLibrary`）与点击跳播同步字幕播放器。
- **Sync `dsh-voice` 0.10.0 (short-video karaoke `.ass` subtitles, native MP3 chapters, direct video STT & Voice Studio creative loop)**: add `subtitleGranularity` (`sentence`/`clause`/`word`) and `1080×1920` `.ass` word-level `\kf` karaoke export; add inline `[pause:500ms]` tags and ASCII word-boundary-safe `pronunciations`; add Markdown auto-chaptering, pure-TS MP3 ID3v2.3 `CHAP`/`CTOC` chapter bookmarks, and `chaptersOutput`; support direct `.mp4`/`.mkv`/`.mov`/`.avi` video container audio extraction in `voice_stt`, zero-drift FFmpeg `atempo` fitting on `subtitleInput`, VBR `Xing`/`Info` multi-segment concatenation stripping, and an Edge TTS keep-alive WebSocket pool; upgrade Voice Studio with 8-second 1-click mic voice cloning (`saveCloneVoice`), visual multi-speaker dialogue synthesis (`synthesizeDialogue`), Workspace Library (`workspaceLibrary`), and a click-to-seek synchronized subtitle follow-along player.

## 0.12.8 (2026-11-18)

- **同步 `dsh-voice` 0.9.1 与双语文档工作台计数**：`dsh-voice` 启动时通过 `ctx.inject(['skills'])` 自动将内置 `voice-workflow` 技能注册进宿主运行时技能表，并将 Voice Studio 设置回退目标 ID 对齐 `cordis.patch.yml` 的 `'voice'` 且严格遵循宿主只读状态；同步更新 Suite 中英双语 README 与使用说明至 10 个原生侧边栏工作台。
- **Sync `dsh-voice` 0.9.1 & bilingual workbench docs**: `dsh-voice` now auto-registers the bundled `voice-workflow` skill into the host runtime `skills` service via `ctx.inject(['skills'])` and aligns the Voice Studio fallback settings entry ID with `'voice'` while honoring host read-only state; update Suite bilingual READMEs and usage guides to cover all 10 native sidebar workbenches.

## 0.12.7 (2026-11-18)

- **同步 `dsh-voice` 0.9.0（第 10 个 5 主题侧边栏工作台 Voice Studio 与专业音频全量升级）**：新增原生 5 主题（原生清透 / 米白纸感 / Claude 暖书卷 / 8-Bit 像素 / 晴空薄荷）Voice Studio 侧边栏工作台与 Coachmark 新手引导（支持 300+ 音色与 10 套人设在线试听、0.8x–1.5x 倍速、浏览器麦克风速记转写、自定义角色与发音词典管理）；新增精确 MP3 帧/Xing/VBRI 时长反馈（`durationMs`/`durationSec`）、`pronunciations` 发音词典（Edge SSML `<sub alias>` 与非递归文本替读）、`subtitleInput` 反向 `.srt`/`.vtt` 时间轴卡点配音、`bgmFile` 播客 BGM 自动闪避、`voice_stt` `diarize` 说话人区分以及 SiliconFlow SHA-256 参考音频 URI 缓存上传。
- **Sync `dsh-voice` 0.9.0 (10th 5-theme sidebar workbench Voice Studio & pro audio upgrades)**: add the native 5-theme (Native Airy / Warm Cream / Claude Warmth / Bright 8-Bit / Airy Mint) Voice Studio sidebar workbench with interactive Coachmark onboarding, in-panel audition of 300+ voices & 10 personas at 0.8x–1.5x speed, browser `MediaRecorder` mic memo transcription, custom voice aliases, and pronunciation lexicon management; add exact MP3 frame/Xing/VBRI duration feedback (`durationMs`/`durationSec`), `pronunciations` lexicon (Edge SSML `<sub alias>` & non-recursive plain replacement), `subtitleInput` reverse `.srt`/`.vtt` timeline-synced dubbing, `bgmFile` podcast BGM auto-ducking, `voice_stt` `diarize` speaker diarization, and SiliconFlow SHA-256 reference voice URI upload caching.

## 0.12.6 (2026-11-18)

- 同步全部 18 个组件升级至 `@stardustlc/dsh-updates@0.2.4`：对话页新增一键原地热更新提醒卡片（无需跳转设置页），后台更新检查周期缩短至 6 小时，主动开启空闲自动更新时覆盖兼容功能小版本与补丁（跨主版本仍需手动确认），并在手动热更新完成后提供一键开启引导。
- Sync `@stardustlc/dsh-updates@0.2.4` across all 18 components: add an actionable in-chat hot-update reminder card, 6-hour background checks, compatible minor+patch idle auto-updates, and a post-manual-update opt-in prompt.

## 0.12.5 (2026-11-18)

- **同步全部 9 大侧边栏工作台交互式聚光灯 + 自动转向箭头分步引导（Coachmark Tour）**：覆盖日历 `0.18.5`、文献库 `0.10.2`、代码安全 `0.8.5`、Dream `0.16.5`、邮件 `0.28.6`、HyperFrames `0.12.4`、演示文稿 `0.24.0`、Remotion `0.11.4` 与 RSS `0.10.5`；顶栏新增 `? 引导` 按钮，首次进入工作台温和引导一次（跳过或完成后写入 `localStorage` 永久不再打扰），支持真实按钮聚光灯高亮、视口边缘自动翻转小箭头、键盘 `←`/`→`/`Esc` 导航与气泡内一键复制对话指令，并移除占高度的静态折叠流程框。
- **同步 `dsh-ppt` 0.24.0 原生公式引擎、四大巅峰商业图示与 `ppt_import` 双向导回**：新增零依赖 LaTeX → 原生可编辑 Office Math（`<m:oMath>`）+ MathML 引擎、麦肯锡 `marimekko` / 多层级 `sankey` / 真·波特 `value-chain` / `swot` 四大图示、第 10 个工具 `ppt_import`（外部 `.pptx` 一键翻新与 Office 修改稿导回并保留 `.history/` 撤销历史）、`P` 键双屏演讲者提词台（含 `L` 键虚拟激光笔）与 `.handout.md` 演讲讲义导出。
- **同步 `dsh-email` 0.28.6 与 `dsh-voice` 0.8.0**：保留 `dsh-email` 互动鲸鱼娘信使与 `dsh-voice` 300+ 在线音色、10 组人设、情绪演技、零样本克隆与 `-16 LUFS` 响度均衡。
- **Sync Interactive Spotlight + Directional Arrow Coachmark Tour across all 9 sidebar workbenches**: update Calendar `0.18.5`, Citations `0.10.2`, Code Security `0.8.5`, Dream `0.16.5`, Email `0.28.6`, HyperFrames `0.12.4`, PPT `0.24.0`, Remotion `0.11.4`, and RSS `0.10.5` with a header **? Tour** button, one-time first-visit onboarding (`localStorage` persisted), live target spotlighting, viewport-aware auto-flipping arrows, `←`/`→`/`Esc` keyboard navigation, and inline 1-click prompt copy, replacing static collapsible workflow boxes.
- **Sync `dsh-ppt` 0.24.0 native Office Math, 4 flagship consulting diagrams & `ppt_import` round-trip sync**: ship the zero-dependency LaTeX → `<m:oMath>` + MathML formula engine (`deck-math.mjs`), `marimekko` / `sankey` / `value-chain` / `swot` layouts, the 10th tool `ppt_import` (external `.pptx` modernization and Office-edited `.pptx` round-trip sync with `.history/` undo), Dual-Screen Presenter View (`P` / `L` laser pointer), and `.handout.md` speaker handout export.
- **Sync `dsh-email` 0.28.6 & `dsh-voice` 0.8.0**: retain interactive Whale-Girl Courier in Email and 300+ live voices, 10 personas, emotion instructions, zero-shot cloning, and `-16 LUFS` loudness mastering in Voice.

## 0.12.4 (2026-11-18)

- **同步 `dsh-voice` 0.8.0 全量音色发现、10 组人设、情绪演技、零样本克隆与响度均衡**：`voice_list` 支持 `online: true` 联网拉取并缓存微软 Edge 300+ 实时音色目录（断网自动回退至 45 个全年龄段与方言内置音色）；新增 10 组 `VOICE_PERSONAS` 角色人设配方（支持 `voice_tts`、`segments[]` 与 `voice_preview`）；支持 `instructions` 情绪语气指令（自动适配 SiliconFlow `CosyVoice2-0.5B` `<|endofprompt|>` 与 `[laughter]`/`[breath]` 副语言标记，及 OpenAI `gpt-4o-mini-tts`）；新增工作区边界受控的 `referenceAudio` + `referenceText` 零样本克隆与可热更新的 `customVoices` 自定义别名设置；新增 `normalizeLoudness: true` 调用本机 FFmpeg 执行 `-16 LUFS` 播客响度均衡。
- **Sync `dsh-voice` 0.8.0 live voice discovery, 10 personas, emotion acting, zero-shot cloning & loudness mastering**: add `voice_list({ online: true })` for cached 300+ live Microsoft Edge neural voices with offline fallback to 45 curated all-age and Chinese dialect voices; add 10 ready-made `VOICE_PERSONAS` across `voice_tts`, `segments[]`, and `voice_preview`; support natural-language `instructions` (mapped to `<|endofprompt|>` with `[laughter]`/`[breath]` on SiliconFlow `CosyVoice2-0.5B`, or `instructions` on `gpt-4o-mini-tts`); add workspace-bounded `referenceAudio` + `referenceText` zero-shot voice cloning, live-reloaded `customVoices` aliases in Settings, and optional `-16 LUFS` podcast loudness mastering via `normalizeLoudness: true`.

## 0.12.3 (2026-11-18)

- **同步 `dsh-voice` 0.7.0 全方位协议加固、长文本/播客合成、双语字幕与代理升级**：Edge TTS 严格校验 `Path:audio` 帧与 `turn.end` 截断保护、HTTP 403 自动校准时钟偏差、XML 1.0 控制字符清洗及方言/多语种/HD 音色支持；新增 `inputFile` 文档直读与 10 万字符分段合成、多角色 `segments` 播客合成、`voice_tts` / `voice_stt` `.srt`/`.vtt` 字幕导出、`autoCompress` 大文件自动转码分段、OpenAI/SiliconFlow `ttsEngine` 预设、零依赖 `socks5://`/`socks5h://` 代理隧道、`voice_preview` `index.html` 试听卡片及内置 `voice-workflow` 技能。
- **Sync `dsh-voice` 0.7.0 hardening, long-form/podcast synthesis, subtitles, and proxy upgrades**: enforce Edge TTS `Path:audio` frame validation and `turn.end` truncation guards, HTTP 403 `Date` clock-skew auto-calibration, XML 1.0 sanitization, and dialect/multilingual/HD voices; add `inputFile` 100k-char chunked synthesis, multi-speaker `segments` podcast synthesis, `.srt`/`.vtt` `subtitleOutput` for both `voice_tts` and `voice_stt`, >25MB `autoCompress`, OpenAI/SiliconFlow `ttsEngine` presets, zero-dependency `socks5://`/`socks5h://` tunneling, `voice_preview` `index.html` audition card, and bundled `voice-workflow` skill.

## 0.12.2 (2026-11-18)

- **同步 `dsh-email` 0.28.5 原创互动鲸鱼娘信使**：替换内置默认信使插画为原创三态表情组（递信 / 摸摸头开心 / 查收新信），邮件工作台右上角新增「信使」召唤开关，支持点击摸摸头粒子互动、实时查收新信与一键跳转收发邮件。
- **Sync `dsh-email` 0.28.5 interactive Whale-Girl Courier**: replace the built-in default courier artwork with an original 3-expression sprite set (deliver / happy headpat / check mail), add a **Courier** summon toggle in the Email workbench header, headpat particle reactions, live mail-check polling, and quick jump-to-inbox actions.

## 0.12.1 (2026-11-18)

- **同步 `@stardustlc/dsh-updates` 0.2.3 侧边栏工作台静默底栏重构**：全部 9 个侧边栏原生工作台在「已是最新」状态下彻底隐藏底部更新栏（零高度占用），仅在检测到兼容新版本或正在执行更新时浮现单行精简提示条；日常手动检查与更新偏好统一归入 DSH 原生「插件」详情页底部，并收紧详情页排版密度。
- **Sync `@stardustlc/dsh-updates` 0.2.3 across all 18 bundled components**: hide the bottom update footer across all 9 sidebar workbenches when up-to-date (zero vertical footprint), surfacing a compact single-line strip only when a compatible update is available or actively installing while retaining full update controls in native Plugin Details.

## 0.12.0 (2026-11-18)

- **同步 dsh-ppt 0.23.0 深度吸收与工作台起稿升级**：扩展至 24 套大师主题、8 套名家范本预设、20 套行业蓝图与咨询价值链五边形箭头（`chevron`）原生图示；外部 `.pptx` 吸收支持拆解嵌套组合形状 `<p:grpSp>`、双强调色、标题/正文字体配对与深色封面反白，并新增面板自助「新建演示文稿」向导与「我的品牌库」。
- **同步 6 大工作台交互闭环升级**：引文 `0.10.0` 新增条目安全删除与 DOI 核查一键转导入预览；日历 `0.18.3` 新增一键复制空闲时段候选文案；梦境 `0.16.3`、代码安全 `0.8.3`、RSS `0.10.3` 与邮件 `0.28.3` 补齐空状态直达操作、上下文感知的一键复制对话指令与可折叠人类使用流程指引。
- **同步核心插件原生可视化设置表单与日常工作流**：钉钉 `0.4.0`、Slack `0.5.0`、SQL `0.6.0` 与语音 `0.6.0` 补齐宿主原生 `Config` 设置面板（支持密钥脱敏与保存即热生效免重启）；FFmpeg `0.7.13`、Docker `0.5.15` 与 FlakeFinder `0.4.16` 全面重写符合人类直觉的上手流程与可复制提示词。
- **Sync dsh-ppt 0.23.0**: expand to 24 curated themes, 8 World-Class Reference Presets, 20 scenario blueprints, and interlocking `chevron` diagrams; upgrade `.pptx` absorption for nested `<p:grpSp>` unwrapping, dual accents, font pairings, and inverted cover polarity, plus a self-serve **New presentation** wizard and **My Brand Library**.
- **Sync 6 Workbench UX upgrades**: Cite `0.10.0` (safe entry deletion & verified-DOI handoff), Calendar `0.18.3` (1-click free-slots copy summary), Dream `0.16.3`, Code Security `0.8.3`, RSS `0.10.3`, and Email `0.28.3` (inline empty-state CTAs, context-aware 1-click prompt chips, and collapsible workflow guides).
- **Sync native Settings schemas & human-first workflows**: DingTalk `0.4.0`, Slack `0.5.0`, SQL `0.6.0`, and Voice `0.6.0` add secret-masked live-reloading DSH `Config` schemas; FFmpeg `0.7.13`, Docker `0.5.15`, and FlakeFinder `0.4.16` ship rewritten goal-oriented workflows and copy-ready prompts.

## 0.11.12 (2026-11-18)

- 同步全部 18 个组件的更新区轻量反馈入口（支持直达 GitHub Star 与对应组件 Issues），补全中英文检索关键词，并新增仓库社交分享预览卡片（`assets/social-preview.jpg`）。
- Sync subtle GitHub Star and component issue links across all 18 components’ update footers, expand bilingual search keywords, and add the 1280×640 repository social preview card (`assets/social-preview.jpg`).

## 0.11.11 (2026-11-18)

- 同步全部 18 个组件至集成 `@stardustlc/dsh-updates` 0.2.1 的补丁版本：恢复 Suite 整包统一更新（移除「切换为独立安装」拆包迁移），保留整包与独立插件的原地热更新与失败自动回滚，检查间隔恢复为每天最多一次。
- Sync all 18 bundled components to their `@stardustlc/dsh-updates` 0.2.1 patch releases: restore unified whole-Suite updates (removing the standalone conversion flow), retain in-place hot reload and automatic rollback, and restore the once-daily background check interval.

## 0.11.10 (2026-11-18)

- 同步全部 18 个套件组件至最新 DSH 0.2.2 深度适配版本：9 个工作台升级动态五风格视觉体系（编辑暖纸、线性暗黑、玻璃拟态、新粗野、高对比无障碍），全部组件补齐双语元数据与 Cordis 4 `ctx.effect` 热重载生命周期清理。
- Update all 18 bundled components to their latest DSH 0.2.2 releases: 9 UI workbenches gain the 5-style dynamic theme system (Editorial Paper, Linear Dark, Glass Studio, Neo-Brutalist, Accessible High-Contrast), and all components include bilingual locale metadata and Cordis 4 `ctx.effect` hot-reload cleanup.

## 0.11.9 (2026-11-17)

- 同步日历 0.17.0，支持发现 iCloud 日历和从文字或截图填写日程草稿，并修复顶栏选中状态的对齐。
- 同步代码安全 0.7.14，更新选项展开后随工作台内容滚动。
- Include Calendar 0.17.0 with iCloud calendar discovery, editable event drafts from text or screenshots, and a corrected toolbar.
- Include Code Security 0.7.14 with update options that scroll with the active workbench tab.

## 0.11.8 (2026-11-17)

- 更新全部 18 个组件。打开任一组件的更新区，可将 Suite 切换为独立安装，保留版本和配置。切换后可单独检查、热更新或开启该组件的空闲补丁自动安装。
- 如果切换时提示重启，Harness 会在下次启动时核对组件是否加载成功。
- Update all 18 bundled components. Use a component’s update area to convert Suite to independent installations at the same versions with the existing settings. Each component can then check, hot-load, or opt into idle patch updates independently.
- If the conversion asks for a restart, Harness verifies the components after startup.

## 0.11.7 (2026-11-16)

- 同步 dsh-ppt 0.20.7，修复 Windows 版 DSH 导出 PPTX 为 PNG 或 PDF 时找不到内置 LibreOffice 引擎的问题。[dsh-ppt #8](https://github.com/STARDUSTLC666/dsh-ppt/issues/8)
- Include dsh-ppt 0.20.7 so the Windows desktop app can export slides to PNG and PDF with its bundled LibreOffice engine.

## 0.11.6 (2026-11-14)

- 同步 Email 0.26.0，恢复工具发送本地附件，支持账号卡片手填服务器，并为新邮件订阅补充附件标记和重启恢复。
- Pin Email 0.26.0 for SMTP attachments, editable custom endpoints, attachment hints and restart catch-up.

## 0.11.5 (2026-11-14)

- 适配 DSH 0.2.2-rc.3：预设同步子代理配置，冒烟脚本断言官方 `schedule_create` / `schedule_list` / `schedule_view` / `schedule_edit`；组件固定到本次 0.2.2-rc.3 兼容版本，最低 Harness 声明提升至 0.2.2-rc.3。
- Support DSH 0.2.2-rc.3: sync the preset delegation rows, assert the official `schedule_create` / `schedule_list` / `schedule_view` / `schedule_edit` tools in the smoke script, pin the components to this 0.2.2-rc.3 round and raise the minimum Harness declaration to 0.2.2-rc.3.

## 0.11.4 (2026-11-08)

- 同步 Email 0.24.0 的账号保护与确认式文件夹管理、Dream 0.14.0 的可信反向代理、FFmpeg 0.7.7 的 DSH 0.2.1-rc.2 兼容，以及 RSS 0.9.12 的官方英文来源与收录规则。
- 其余 14 个组件版本保持不变，仍为 18 个独立插件的组合安装；各插件的更新由用户选择，不强制安装。
- Pin Email 0.24.0, Dream 0.14.0, FFmpeg 0.7.7 and RSS 0.9.12. Keep the other 14 components and optional-update behavior unchanged.

## 0.11.3 (2026-11-07)

- 同步 Email 0.23.0：安全 HTML 草稿与回复、中英法引用、可信回复开关、确认定时发送、Google 授权与企业邮预设、默认关闭的邮件任务。
- Include Email 0.23.0 rich outgoing mail and optional automation. Scheduling requires DSH to stay running; mail tasks and result replies require explicit opt-in. Updates remain optional.

## 0.11.2 (2026-11-06)

- 同步 RSS 0.9.11：订阅管理使用 DSH 已认证接口，修复新版桌面端移除来源头后无法保存订阅的问题。
- 同步 Code Security 0.7.11：明确显示保存报告的时间与范围，减少公开元数据的高熵误报，私钥基线绑定完整材料。
- Include RSS's authenticated desktop subscription fix and Code Security's saved-report context and credential-evidence corrections. Updates remain optional.

## 0.11.1 (2026-11-05)

- 同步 Email 0.22.1：适配 VPN 的 Fake-IP 解析，通过加密 DNS 验证公网目标并固定连接，图片失败时显示原因。
- Include Email 0.22.1: verified public downloads on Fake-IP networks and localized image failure reasons. Updates remain optional.

## 0.11.0 (2026-11-05)

- 同步 Email 0.22.0：IMAP 单封与批量移入废纸篓、明确确认与有条件撤销；安全图文阅读、逐封允许外部图片，以及更完整的原文回复。
- Include Email 0.22.0: confirmed IMAP Trash with conditional Undo, inert formatted reading, per-message external-image consent and longer threaded replies.
- 其余组件保持既有版本；更新与重启继续由使用者选择。


## 0.10.2 (2026-11-04)

- 同步 Email 0.21.5：已登录的局域网浏览器可配置邮箱，保留原本的本地接口限制和用户更新选择。
- Include authenticated LAN email settings without relaxing the legacy route guards or enabling automatic installation.

## 0.10.1 (2026-11-04)

- 18 个组件锁定到本轮已验证的新版本；PTC 适配宿主执行器拆分，保留旧宿主分支与原来的 SDK。
- Pin all 18 components to the verified releases and adapt the PTC preset and contract checks to the current executor API.

- 同步共享界面：嵌入设置时继承宿主底色，输入框跟随主题，空状态保持可读宽度；新版 DSH 可显示插件设置图标。
- Align embedded surfaces, themed inputs, readable empty states and optional native settings icons.


## 0.10.0 (2026-11-03)

- 更新页脚说明不兼容的原因：DSH 版本、Node.js 版本、已弃用或非插件包，而不是只说“新版本暂不兼容当前环境”；当前版本继续可用。
- `scripts/sync-workbench-ui.mjs` 覆盖第十份副本 `packages/updates/lib/ui-kit.js`，`--check` 现在能发现共享更新页脚的 UI 漂移。
- README 中英文新增「包含哪些组件」目录（18 个组件按产品线分组、链接各自仓库，并指出 Review 与 Computer Use 不在其中）与「兼容性与混合安装」说明。
- 使用说明中英文补齐排错表（重复 loader 条目、缺少更新入口、按钮不可点、不兼容提示、偏好文件损坏等），并新增英文排错章节。
- Name the reason an update is incompatible instead of only refusing it, cover the shared footer's tenth workbench-UI copy in `--check`, and document the component directory, mixed installs and troubleshooting in both languages.

- 同步共享 workbench-ui v1.1：Page 外 Empty / Dialog / Status 自带样式与 `.dshw` 主题作用域，Status 新增 warn 色调。
- Sync workbench-ui v1.1: standalone Empty / Dialog / Status now carry styles and `.dshw` theme scope, and Status gains a warn tone.

## 0.9.1 (2026-10-30)

- 同步 18 个组件的图标补丁版本；Review 与 Computer Use 保持独立安装。

- 原生插件列表与详情新增专门生成的鲸鱼娘图标：大头像、独立功能符号、透明留白，适合 30 / 36 px 显示；原封面保留。
- Add purpose-made whale-girl artwork with a distinct function emblem, transparent padding and small-size readability; preserve the original cover.


## 0.9.0 (2026-10-30)

- 同步 Calendar 0.14.1：新增只读空闲时段查询、工作时间与缓冲条件、明确的时区和范围；选择候选只填写新建草稿，并保留夏令时重复钟点的绝对时间。
- 透明及取消日程不再产生冲突提示；其余 17 个组件版本不变，自动安装仍默认关闭。
- Include Calendar availability suggestions, exact draft instants and consistent conflict checks.


## 0.8.0 (2026-10-30)

- 同步 Email 0.21.0：新增可选 POP3 收信、稳定 UIDL、本地检索范围和附件，继续使用 SMTP 草稿确认；其余 17 个组件版本不变。
- 说明 POP3 的只读收件箱与协议限制；不提供虚假的服务器未读、星标或已发送文件夹。自动安装仍默认关闭。
- Include opt-in POP3 receiving and preserve the existing SMTP confirmation flow.


## 0.7.1 (2026-10-29)

- Pin all 18 component documentation releases; Review and Computer Use remain independently installable.

- 补齐中英文使用流程：准备、入口、具体操作与结果核对；新增累计 npm 下载徽章并保留月统计。
- Add practical getting-started workflows and lifetime npm download badges alongside monthly counts.

## 0.7.0 (2026-10-29)

- 同步 PPT 0.20.0、Remotion 0.10.0、HyperFrames 0.11.0、FFmpeg 0.7.1。
- 三个创作工作台支持工程检索与排序；新增视频总览图，HyperFrames 技能与渲染器同步官方 0.8.214。
- 保留原文件、未保存修改保护与用户选择更新；自动安装仍默认关闭。
- Sync searchable project libraries, bounded video contact sheets and official HyperFrames 0.8.214.

## 0.6.3 (2026-10-29)

- 同步仓库与 npm 的简明介绍、中英文 README 和反馈入口；本次为文档与包元数据更新。
- Sync npm descriptions and both README guides with the repository, including issue and pull-request links.
- Pin all 18 component documentation patches; Review and Computer Use remain separate packages.

## 0.6.2 (2026-10-28)

- 同步 Voice 0.5.0、CodeSecurity 0.7.4、SQL 0.5.5、RSS 0.9.4、Flakefinder 0.4.4、HyperFrames 0.10.1、Remotion 0.9.1。
- 跟进 Edge 在线语音 v2 协议、Git 属性隔离、写操作确认提示，以及官方 HyperFrames 0.8.211 技能与渲染环境；自动安装仍默认关闭。
- 20 个独立插件和 Suite 的本轮审查范围见验证记录；Review 和 Computer Use 继续独立安装，不计入 Suite 的 18 组件。未配置账号或 Docker 引擎不记为实测通过。

## 0.6.1 (2026-10-28)

- 同步 SQL 0.5.4：MySQL / PostgreSQL 查询逐次使用独立只读事务，完成或报错后回滚；取消和截流销毁连接。
- PostgreSQL 以扩展协议拒绝同一请求内的多条命令，修复修改会话默认设置后通过写函数绕过只读保护的问题。
- 自动安装仍默认关闭，用户可在原有页面底部检查并选择更新。

## 0.6.0 (2026-10-28)

- 同步 HyperFrames 0.10.0 与 Remotion 0.9.0：素材页支持直接调整图片顺序，保留旧成品，重新导出后生效。
- HyperFrames 技能与渲染器同步官方 0.8.209，补齐发布资源完整性校验。
- 自动安装仍默认关闭，功能版本升级由用户选择。

## 0.5.0 (2026-10-28)

- 同步 PPT 0.19.0：在原工作台选择分享成品包或完整工程包，分享包附当前逐页讲稿；普通下载无需 AI 预审。
- 下载徽章使用明确的 UTC 完整日期窗口，拒绝 npm 相对日期接口返回的过期零值，补齐 Review 与 Computer Use。
- 自动安装继续默认关闭。PPT 是功能版本升级，由用户确认是否安装。

## 0.4.1 (2026-10-27)

- 同步 18 个组件的底部更新区：在原有工作台或原生详情页操作，记录与选项原地展开，不再增加更新设置菜单。
- 组件底部直接说明 Suite 整包范围；自动安装默认关闭，保留确认、任务与未保存修改保护。

## 0.4.0（2026-10-27）

- 同步全部 18 个组件的独立更新入口，保留组件各自页面与设置，不新增总更新页。Suite 组件明确通过整包更新。
- 自动安装默认关闭，需明确开启；只在空闲且没有未保存修改时安装兼容稳定补丁，保留稍后、忽略与取消。
- 通过官方 DSH 包管理接口安装与恢复，不强制重启、不替换本地源码安装；首次获取入口仍需手动更新一次。
- 要求 DSH 0.2.1-rc.3 或更新版本。验收范围见[本次记录](docs/validation-2026-10-27-updates.md)。

## 0.3.1（2026-10-26）

- 同步 Docker、Slack、钉钉、极简 PTC、Cite、Code Security、FFmpeg 和 Codex Port 的问题修复，保持 18 个组件与现有启用方式。
- 组合内的 PTC 预设同步官方提示词组合修复；锁定组件的精确版本与 registry 完整性。
- 验收范围见[本次记录](docs/validation-2026-10-26.md)。

## 0.3.0（2026-10-25）

- 更新九个独立插件的原生工作台：Calendar 0.12.0、Cite 0.6.0、Code Security 0.6.0、Dream 0.12.0、Email 0.19.0、HyperFrames 0.8.0、PPT 0.17.0、Remotion 0.7.0、RSS 0.8.0。
- 主区操作与配置分工更清楚，统一中英、深浅色、窄屏、键盘焦点和未保存保护；原设置入口继续可用。
- 新增共享工作台组件规范与显式同步脚本，各组件仍可独立构建和安装。其余九个组件版本不变。
- 本轮真实操作与模拟账号边界见 [验收记录](docs/validation-2026-10-25-workbenches.md)。

## 0.2.37（2026-10-25）

- 同步 Dream 0.11.0：模型只建议采纳，用户在面板确认后回用；全局经验明确确认范围，规则桥接默认只读预览。
- 同步 Email 0.18.1：修复数字字符串 UID 的读信、标记、附件与回复操作；AgentMail 标识保持原样。
- 同步 RSS 0.7.1：异常正文不再因反复扫描而卡住宿主。其余 15 个组件版本未变，继续适配官方 DSH 0.2.1-rc.3。

## 0.2.36（2026-10-24）

- 同步 PPT 0.16.1，适配 DSH 0.2.1-rc.3 的动态模型目录：视觉检查、AI 预审与模拟答辩按提供方和模型 ID 保留选择。
- 模型下线后要求重新选择；目录刷新和重排不再自动切换到其他模型。其余 17 个组件版本未变。

## 0.2.35（2026-10-23）

- 同步 PPT 0.16.0：可选实际 PPTX 图片检查、受限排版修复、新副本与重新渲染复查，支持前后画面和问题区域对比。
- 保留原文、数值与数据绑定，提供停止、调用上限、未解决问题与本地检查记录；默认生成不调用视觉模型。
- 其余 17 个组件版本未变。PPT 的 Windows、真实 DSH Web、真实模型样例和原生渲染范围详见验证记录，桌面原生窗口另行验收。

## 0.2.34（2026-10-23）

- 同步 PPT 0.15.0：按需启用数字来源与公式追溯、现场假设推演，以及来源更新的页面差异预览和确认保存。
- HTML 保留交互，PPTX 保存确认后的静态结果，备注附来源、公式和假设；支持离线参数导回、保存副本与撤销。
- 其余 17 个组件版本未变。PPT 已完成真实 DSH Web、离线浏览器和四页最终 PPTX 官方引擎渲染检查；桌面原生窗口逐项操作另行验收。

## 0.2.33（2026-10-22）

- 同步 PPT 0.14.0：成品区新增可选 AI 预审与模拟答辩，默认关闭，复用 DSH 模型并限制调用次数。
- 支持查看原文与表达改稿、将所选建议和备用问答页另存可撤销副本、导出问答与待补充材料；修复工作台深色主题。
- 其余 17 个组件版本未变。PPT 的真实 Web 操作使用原生模拟模型验收，不代表真实模型效果或桌面原生窗口已经通过。

## 0.2.32（2026-10-21）

- 同步邮件 0.18.0：新增 AgentMail US/EU 邮箱与 API Key 账号，提供收件箱/已发送、分页搜索、正文与附件、已读/星标和回复草稿界面；人工预览确认后发送并保留回复线程。
- 明确 API 邮箱与 IMAP 的 UID、搜索和附件限制，保留禁止收件人与不自动重发保护。AgentMail 目前按无真实账号的要求完成模拟协议及官方 Web 宿主操作验收，真实服务投递尚未验证。

[返回简介](README.md) · [使用说明](docs/USAGE.md) · [验证记录](docs/VALIDATION.md)

## 0.2.31（2026-10-21）

- 同步邮件 0.17.3：修复服务端搜索静默返回空时的漏搜，默认分批扫描最近 5000 封信封，可继续更早窗口，并返回实际覆盖范围；信封命中不下载正文或附件（Email #25）。
- 其余 17 个组件保持原版本。

## 0.2.30（2026-10-21）

- 同步 PPT 0.13.0：逐页 Markdown 讲稿、图片读取取消、外部成品覆盖保护与另存副本，以及键盘保存、未保存提醒和错误重试。
- 同步日历 0.11.2：空字段清除、TZID / 夏令时保留、复杂重复系列保护与明确的整系列操作范围；PPT 与日历引导跟随宿主语言。
- 同步邮件 0.17.2：阻止无 MOVE / UIDPLUS 服务器上可能误删其他邮件的移动操作，包含 0.17.1 的账号与发信策略修复。
- 同步安全检查 0.5.1、SQL 0.4.6 与语音 0.3.7：包含 Git 命令钩子防护、数据库只读校验与语音地址 / 工作区边界修复；其余 12 个组件保持原版本。

## 0.2.29（2026-10-17）

- 跟随 9 个组件的「首次使用分步引导」版本：`dsh-email 0.17.0`、`dsh-calendar 0.11.0`、`@stardustlc/dsh-dream 0.10.0`、`dsh-rss 0.7.0`、`dsh-ppt 0.11.0`、`dsh-code-security 0.5.0`、`dsh-hyperframes 0.7.0`、`dsh-remotion 0.6.0`、`dsh-cite 0.5.0`。
- 锁文件同步；其余 9 个组件版本未变。
## 0.2.28（2026-10-17）

- 依赖 pin 跟随 `@stardustlc/dsh-dream` **0.9.1**（派生索引紧凑序列化，−32% 体积）与 `@stardustlc/dsh-docker` **0.4.2**（补 `publishConfig.access`）。
- 其余 16 个组件版本未变；`minimumReleaseAgeExclude` 与 pin 逐条对齐。
## 0.2.27 (2026-10-17)

- 同步日历 0.10.4、邮件 0.16.3 与 RSS 0.6.3：修复标签与输入框关联、快速打开空连接表单、服务商提示误脱敏及英文窄窗口布局。
- 在官方 DSH 0.2.1-alpha.5 补齐 15 个插件的基础操作记录与同一会话的技能启停检查；Docker、Slack、钉钉业务操作暂缓，其他组件版本保持不变。验收边界见 [逐插件记录](docs/validation-2026-10-17-human.md)。

## 0.2.26 (2026-10-17)

- 同步极简 PTC 0.5.6 及套件预设：修复完整提示词覆盖工具 SDK，保留极简身份与必要的官方工具声明，按作用域和运行格式生成。
- 适配核对官方 DSH 0.2.1-alpha.5；共同加载验收新增“模型提示词必须包含当前工具 SDK”检查，避免仅凭工具注册成功判定可用。其余 17 个组件保持原版本，详见 [本次记录](docs/validation-2026-10-17-alpha5.md)。

## 0.2.25 (2026-10-15)

- 同步 Code Security 0.4.1：中英文设置工作台、可选 Betterleaks / Semgrep CE / OSV、统一脱敏和 Python 依赖解析，以及默认关闭的逐轮改动检查。
- 复查保留范围和引擎，失败不会被记为修复完成；本地规则与增强引擎共用明确的覆盖状态。其余组件固定为上一版已发布版本，详见 [本次验收](docs/validation-2026-10-15-security.md)。

## 0.2.24 (2026-10-15)

- PPT 0.10.0：工作台和工具支持复制/删除页面，保留图文、图表与备注，结构修改可撤销；保护最后一页与未保存输入。
- FFmpeg 0.5.0：修复 GIF 截取选项及调色板生成，统一拼接素材尺寸、帧率和像素比例；有声/无声混合时补静音，保留原有声音。
- RSS 0.6.2：请求独立管理直连、代理隧道及 TLS 套接字错误；更新 Undici，增加 Windows/Linux、Node 22/24 检查。
- 极简 PTC 0.5.5：移除新版已停用的 toolFilter，使用官方调度服务的子代理限制；提供可选持久 Node 补丁，默认仍为逐次运行。
- 同步 Code Security 0.3.8，修复此前组合包仍锁旧版的问题。详见 [验证记录](docs/validation-2026-10-15.md)。

## 0.2.23 (2026-10-08)

- 同步 Email 0.16.2：Windows OAuth2 令牌使用当前用户 DPAPI 加密，有效旧数据原位迁移；加密不可用或数据损坏时保留原文件，提供中英文恢复提示。
- 其他组件保持已验证版本；Windows 原生加密及隔离网页账号交互见 [继续复查记录](docs/validation-2026-10-08-oauth2.md)。

## 0.2.22 (2026-10-08)

- 同步 Email 0.16.1：发信与草稿的相对附件使用当前会话工作区，避免误读启动目录同名文件；中英文说明区分可信跳过、禁止规则与 Full Access 确认边界。
- 仓库简介和双语 README 邀请使用者提交 issues 与 PR，其余组件功能版本保持。详见 [继续复查记录](docs/validation-2026-10-08-followup.md)。

## 0.2.21 (2026-10-05)

- 同步 16 个独立插件：成品 ZIP、禁止收件人、媒体工程可恢复归档、增量订阅不漏条目、技能迁移预览、精确容器参数与会话工作区解析。Dream 0.9.0 与钉钉 0.2.2 保持原版本。
- 修复取消、并发状态保存、真实日期、64 位整数和同名列；极简 PTC 按宿主能力启用定时工具。详见 [逐插件审查记录](docs/validation-2026-10-05-audit.md)。
- 真实界面操作补修日历悬浮按钮遮挡发送、浮层裁切，以及极简 PTC 定时服务并行启动导致的预设加载失败。

## 0.2.20 (2026-10-05)

- 同步 Dream 0.9.0：安静后合并整理、持久化延后队列、聊天独立使用/贡献控制、分组原子审阅与事实到期复核。
- 自动候选保留核对过的脱敏原话；取回与使用反馈不冒充重新核验，缓存按完整内容和到期时间失效。详见 [Dream 验收](https://github.com/STARDUSTLC666/dsh-dream/blob/master/docs/validation/0.9.0.md)。

## 0.2.19 (2026-10-04)

- 同步 Email 0.15.3 的持久化新邮件弹窗开关和 RSS 0.6.0 的五类推荐源目录、文章预览与订阅入口，其余 16 个插件保持原版本。
- 独立插件的 Windows 回归、官方宿主浏览器操作与真实 RSS 抓取通过；原生桌面本轮未操作。详见 [邮件通知开关验收](https://github.com/STARDUSTLC666/dsh-email/blob/main/docs/validation/0.15.3.md) 与 [RSS 推荐源验收](https://github.com/STARDUSTLC666/dsh-rss/blob/master/docs/validation-0.6.0.md)。

## 0.2.18 (2026-10-04)

- 同步 Dream 0.8.1：辅助整理对明确支持关闭推理的模型使用短 JSON 提取，修复真实 DeepSeek 因推理耗尽预算而丢失候选的问题；主任务设置与其余 17 个插件版本不变。
- 真实模型检查使用隔离的演示资料，本地已有密钥未复制到测试目录；原生桌面窗口最小化，未抢占前台操作。详见 [Dream 0.8.1 验收](https://github.com/STARDUSTLC666/dsh-dream/blob/master/docs/validation/0.8.1.md)。

## 0.2.17 (2026-10-04)

- 同步 Dream 0.8.0：符合条件的任务收尾自动提取带来源的候选；人工采纳后，在相关新任务自动回用。默认每日最多 4 次辅助调用、间隔 10 分钟，新输入可取消，独立开关控制。
- 沿用其余 17 个公开组件版本；自动候选不写日记、不自动采纳或修改规则。官方 RC2 / alpha 的完整会话流程及 18 插件同载检查通过，详见 [验收边界](docs/validation-2026-10-04-dream-auto.md)。

## 0.2.16 (2026-10-03)

- 同步 Dream 0.7.1、PPT 0.8.1、Calendar 0.10.1、Email 0.15.2、RSS 0.5.2、HyperFrames 0.5.1 与 Remotion 0.4.1，固定公开组件版本。
- 补齐 Dream / PPT 工作台英文界面和后台恢复引导；修复邮件 / 日历 / RSS 的菜单切换滞后，以及日历悬浮按钮、日期和重复详情。用户资料保留原文。
- 七个组件 1103 项 Windows 测试通过、1 项可选压力测试跳过；官方 RC2 / alpha 的 110 工具、35 插件技能、19 输出样例检查通过。浏览器操作与桌面 / 真实服务边界见 [验收记录](docs/validation-2026-10-03-language.md)。

## 0.2.15 (2026-10-03)

- 同步独立组件：Dream 0.7.0、PPT 0.8.0、Calendar 0.10.0、Email 0.15.1、HyperFrames 0.5.0、Remotion 0.4.0、Cite 0.4.1。
- 包含经验审阅 / 规则回滚、PPT 轻量编辑、ICS 导入、邮件草稿和可信收件人预览、媒体模板渲染，以及中英文文献工作台。各功能先在独立组件完成验收，行为变化见对应更新记录。
- 兼容验证覆盖官方 DSH 0.2.0-rc.2 与 0.2.1-alpha.1；alpha 仍为预发布频道。各设置页的双语完成度不一，Dream 与 PPT 尚以中文为主。

## 0.2.14 (2026-10-02)

- 同步独立组件：`dsh-calendar@0.9.4`、`dsh-email@0.14.7`、`dsh-ppt@0.7.0`。
- 组件版本固定在依赖清单中；详细行为变化见各组件更新记录。

## 0.2.13 (2026-10-02)

- 同步独立组件：`dsh-rss@0.5.1`。
- 组件版本固定在依赖清单中；详细行为变化见各组件更新记录。

## 0.2.12 (2026-10-02)

- 同步独立组件：`dsh-rss@0.5.0`。
- 组件版本固定在依赖清单中；详细行为变化见各组件更新记录。

## 0.2.11 (2026-10-02)

- 同步独立组件：`dsh-email@0.14.6`。
- 组件版本固定在依赖清单中；详细行为变化见各组件更新记录。

## 0.2.10 (2026-10-01)

- 同步独立组件：`dsh-ppt@0.6.0`。
- 组件版本固定在依赖清单中；详细行为变化见各组件更新记录。

## 0.2.9 (2026-10-01)

- 同步独立组件：`dsh-calendar@0.9.3`、`dsh-rss@0.4.3`。
- 组件版本固定在依赖清单中；详细行为变化见各组件更新记录。

## 0.2.8 (2026-10-01)

- 同步独立组件：`@stardustlc/dsh-dream@0.6.0`、`dsh-email@0.14.5`、`dsh-hyperframes@0.4.2`、`dsh-slack@0.3.3`。
- 组件版本固定在依赖清单中；详细行为变化见各组件更新记录。

## 0.2.7 (2026-09-29)

- 依赖 pin 跟随 `@stardustlc/dsh-dream` **0.5.1**：修复日记 BOM 读空与心境键原型污染；检索纪律（候选/无证据默认不注入、版本判定需包名上下文、预算按排名整条装入）；证据纪律 R2′（read→可用、claimed→候选）；存储可诊断（`orphanEvents`/`unsupportedVersions`/checkpoint）与锁心跳。
- 已知限制：知识库很大时读/写仍随历史线性增长，本版不承诺大库性能（见该组件 CHANGELOG 0.5.1）。
- 其余 17 个组件版本未变；`minimumReleaseAgeExclude` 与 pin 逐条对齐。

## 0.2.6 (2026-09-29)

- 依赖 pin 跟随 `@stardustlc/dsh-dream` **0.5.0**（M1：有来源的经验——新增 `dream_learn` / `dream_context` / `dream_review`，新数据目录 `<journalDir>/knowledge/`，只读经验面板）。
- 工具契约计数随之从 96 → **99**（18 个组件同载复验通过）；旧日记与既有六工具行为不变、无迁移。
- 其余 17 个组件版本未变；`minimumReleaseAgeExclude` 与 pin 保持逐条对齐。

## 0.2.5 (2026-09-29)

- 依赖 pin 跟随 `@stardustlc/dsh-dream` **0.4.1**：修复 Desktop 启动失败（前端模块注册 ID 与 scoped 包名不一致导致 `duplicate factory registration`）。0.4.0 的日记面板功能不受影响，本版只是让 Desktop 能正常激活该入口。
- 其余 17 个组件版本未变；`minimumReleaseAgeExclude` 与 pin 保持逐条对齐。

## 0.2.4 (2026-09-29)

- 依赖 pin 跟随今天发布的三个组件：`@stardustlc/dsh-dream` **0.4.0**（新增只读「梦境日记」可视化面板）、`dsh-calendar` **0.9.2**（OAuth 刷新失败按错误码给可操作指引且不回显响应正文）、`dsh-email` **0.14.4**（SMTP 每次发送独占连接，取消真正生效）。
- `minimumReleaseAgeExclude` 放行名单改为**与 18 个 pin 逐条对齐**（此前名单比 pin 还旧，新版本可能被 pnpm 的发布龄门槛挡住）。
- 其余 15 个组件版本未变，仍为线上最新。

## 0.2.3 (2026-09-28)

- 兼容验证更新到 Harness 0.2.0-rc.1：18 个组件在同一宿主共同加载，注册 96 个工具、35 个技能，契约检查通过（`tools` / `skills` / 健康检查 / 输出检查 / 注册丢失检查）。
- 新增 `scripts/verify-compat.mjs`（`pnpm run verify:compat --harness-root <检出>`）：对着任意构建好的 Harness 检出重跑整套离线验证并产出 JSON 报告。
- 依赖 pin 同步到本次发布的组件版本（含 `dsh-code-security` 0.3.6、`dsh-email` 0.14.3、`dsh-hyperframes` 0.4.1、`dsh-remotion` 0.3.4 等 18 个组件）。
- 修正 README 安装命令块被行内注释污染的问题（测试守护）。

## 0.2.2 (2026-09-28)

- 跟随 @stardustlc/dsh-dream 0.3.4：修复 [#2](https://github.com/STARDUSTLC666/dsh-dream/issues/2)（`dream_digest` 摘要此前丢弃全部梦原料，模型只看到标题与轮数；现在实际输出用户原话、助手回应与工具足迹）、支持 Harness v4 会话文件并过滤推理块与自动注入上下文、跳过空会话、标题/目录/工具名一并脱敏。
- 合同测试增强：在真实宿主里以当前 `SESSION_FORMAT_VERSION` 写入一条会话，断言 `dream_digest` 经宿主工具调度可读、可渲染出人类内容；`secure_scan` 补充模型可见输出与规范结果的一致性断言。
- 依赖 pin 与 `minimumReleaseAgeExclude` 放行名单同步为 @stardustlc/dsh-dream@0.3.4；其余 17 个组件线上仍是最新，版本未变。

## 0.1.10 (2026-09-20)

- 跟随 dsh-calendar 0.8.2：修**主题色误用**（宿主遮罩 token `--dsw-alias-bg-mask-3` 在 DSH 0.1.6-alpha.2 里实测是 48% 黑，之前被当淡色 hover/底纹用，导致周视图「今天」列、月视图格子 hover、骨架屏、详情 tag 发深灰）与 **Esc 关错层**（打开详情/表单时按 Esc 会连整个日历浮层面板一起关；现在只关最上面一层，并处理宿主 Modal 让行、输入法组合、多面板层序）。
- 依赖 pin 与 `minimumReleaseAgeExclude` 放行名单同步为 dsh-calendar@0.8.2；其余 17 个组件线上仍是最新，版本未变。
- 组合补丁 `cordis.patch.yml` 配置未变，本版仅依赖、锁文件与文档更新。

## 0.1.9 (2026-09-20)

- 跟随 dsh-calendar 0.8.1：新增**真 DOM 行为测试层**（jsdom + 真 React，7 条），并修它抓到的三个问题 —— ①同一批次内拖动不提交（提交前的落点判断读了过期的 React state）；②`requestAnimationFrame` 显式走 `window.*`；③四处 React key 警告。功能上无行为变化（拖拽改期仍是 0.8.0 的能力）。
- 依赖 pin 与 `minimumReleaseAgeExclude` 放行名单同步为 dsh-calendar@0.8.1；其余 17 个组件线上仍是最新，版本未变。
- 组合补丁 `cordis.patch.yml` 配置未变，本版仅依赖、锁文件与文档更新。

## 0.1.8 (2026-09-19)

- 跟随 dsh-calendar 0.8.0：周视图**拖拽改期**（上下改时间、左右换天、15 分钟吸附、拖底部改时长、rAF 边缘自动滚动、键盘微调、乐观更新 + 失败回滚 + 5 秒撤销）。该版经过**两轮独立评审**：修掉「面板渲染即崩（TDZ）」「点事件同时弹新建」「浮层面板里横向换天失效」「卸载后残留监听器可能替用户提交改期」等硬伤；**重复日程与超过 24 小时的日程暂不支持拖动改期**（CalDAV 里整个系列是一个对象，拖动会重锚系列起点）。
- 依赖 pin 与 `minimumReleaseAgeExclude` 放行名单同步为 dsh-calendar@0.8.0；其余 17 个组件线上仍是最新，版本未变。
- 组合补丁 `cordis.patch.yml` 配置未变，本版仅依赖、锁文件与文档更新。

## 0.1.7 (2026-09-19)

- 跟随 dsh-calendar 0.7.0：面板**记住上次用的视图**（月/周/议程）、周视图**默认落在 07:00**（不裁剪事件，仍可上滚）、**窄容器适配**（设置页那种窄面板里芯片显示标题而非只剩「10:00 …」）；另修月视图格子 `button` → `div role=button`（按钮不能嵌套按钮）。
- 依赖 pin 与 `minimumReleaseAgeExclude` 放行名单同步为 dsh-calendar@0.7.0；其余 17 个组件线上仍是最新，版本未变。
- 组合补丁 `cordis.patch.yml` 配置未变，本版仅依赖、锁文件与文档更新。

## 0.1.6 (2026-09-19)

- 跟随 dsh-calendar 0.6.0：设置页新增**月 / 周 / 议程**日历面板（点日程开详情、可直接增删改、保存前冲突检测），以及**面板内连接配置**（Google / iCloud / Nextcloud / 自建，先「测试连接」再保存，密钥不回填前端）；另新增 `scripts/google-oauth.mjs`，一条命令换 Google refresh token。
- 依赖 pin 与 `minimumReleaseAgeExclude` 放行名单同步为 dsh-calendar@0.6.0；其余 17 个组件线上仍是最新，版本未变。
- 双语文档表格补上面板与面板内配置说明；组合补丁 `cordis.patch.yml` 配置未变，本版仅依赖、锁文件与文档更新。

## 0.1.5 (2026-09-19)

- 跟随 dsh-email 0.13.1：该版本内置一份社区公共客户端注册（贡献者 [gurio-wine](https://github.com/gurio-wine) 注册并授权项目内置使用），Outlook / Exchange Online 的 OAuth2 登录开箱即用，不再要求每个用户自己注册 Azure 应用；用户仍可在设置页卡片里填自己的 `clientId` 覆盖，卡片会显示当前生效的应用 ID。
- 依赖 pin 与 `minimumReleaseAgeExclude` 放行名单同步为 dsh-email@0.13.1；其余 17 个组件线上仍是最新，版本未变。
- 双语文档表格补上「OAuth2 开箱即用」；组合补丁 `cordis.patch.yml` 配置未变，本版仅依赖、锁文件与文档更新。

## 0.1.4 (2026-09-19)

- 依赖对齐 npm latest（2026-09-19 用 `npm view <pkg> version --registry https://registry.npmjs.org/` 逐个核对 18 个组件）：dsh-email 0.10.7 → 0.13.0、dsh-voice 0.3.3 → 0.3.4、dsh-ppt 0.4.2 → 0.4.3、dsh-ffmpeg 0.4.2 → 0.4.3、dsh-calendar 0.5.3 → 0.5.4、dsh-minimal-ptc 0.4.5 → 0.4.7；其余 12 个组件线上即已是最新，版本未变。
- 同步 pnpm-lock.yaml 与 `minimumReleaseAgeExclude` 放行名单（含今天新发布的 5 个版本与 dsh-minimal-ptc 0.4.7）。
- 组合补丁 `cordis.patch.yml` 的配置内容未变，本版仅依赖与锁文件更新。

## 0.1.3 (2026-09-15)

- 适配并验证官方 Harness 0.1.5-rc.1：整套同载、工具/技能契约与 Web 鉴权检查通过。
- Node 要求与宿主统一为 `^22.19.0 || >=24.0.0`；更新中英文兼容性说明。
- 修复套件与组件同时作为 profile 层启用时的重复 id 启动失败：套件使用 npm 依赖自动安装已验证的 18 个组件，用户只需安装套件；补充旧安装方式的迁移命令。
- 启动验收实际挂载极简 PTC agent，校验 `run_code` 入口与插件工具继承；支持通过官方 CLI 安装真实发布 tarball，覆盖依赖解析与组合层启用。

## 0.1.2 (2026-09-08)

- 在官方 `@deepseek-ai/dsh@0.1.3-alpha.2` 上复验：18 个组件同载，96 个工具、34 个技能；隔离 Web 启动、token 鉴权（303/401/200）与进程退出全部通过；
- 同步更新中英文 README 的兼容性说明；
- 本次为文档与兼容性声明补丁，组合补丁内容未变。

## 0.1.0 (2026-08-27)

- 组合补丁一次注入 18 个组件的默认配置，各行与组件自带 `cordis.patch.yml` 一致；
- 扁平化设计：移除 git 子依赖（pnpm `blockExoticSubdeps`），套件与组件经一条 `dsh plugin add` 命令直装；
- 五条产品线：办公流（含做梦记忆）/ 媒体工坊 / DevOps / 通知 / 预设；
- 一致性测试：补丁结构与 18 组件包名对应、字段约束、README 安装命令与组件清单互验（7 测试）；
- 在 `@deepseek-ai/dsh@0.1.1-rc.2` 上验证：18 组件同载启动，HTTP 200，零报错。
- 2026-08-31：在 `@deepseek-ai/dsh@0.1.2-alpha.2` 上复验：18 组件同载启动，token 鉴权正常，零报错；补丁无需改动。

## 更早的改动

完整历史可查阅 [GitHub 提交记录](https://github.com/STARDUSTLC666/dsh-suite/commits/master)。
