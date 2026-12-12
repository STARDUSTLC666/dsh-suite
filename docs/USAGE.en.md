# dsh-suite usage guide

[Overview](../README.en.md) · [Changelog](../CHANGELOG.md) · [Validation](VALIDATION.md)

## UI language

Select Chinese or English in DSH Settings → General → Language. Both interfaces use the same saved lessons, drafts, feeds, events and projects; language changes do not duplicate or translate user content. Native file controls follow the OS/browser language and original engine diagnostics remain intact. Dream can consolidate lesson candidates after task completion and a quiet period, within its budget, and retains manual tools. Candidates require human acceptance before reuse. Each chat controls contribution and use separately. It never automatically accepts candidates, edits user projects or treats retrieval counts as fact verification.

## Install / Uninstall

Installing the suite automatically installs the verified versions of all 18 components. The profile activates one suite layer, which loads the components:

```bash
dsh plugin --profile web add @stardustlc/dsh-suite
```

If the installed version is older than npm's `latest`, check the profile's pnpm `minimumReleaseAge` policy. A newly published suite or component may still be in the waiting period. Keep the policy in place, rerun the command after the suite and its components are eligible, and check the installed version.

Alternatively, install the suite source from GitHub; its components still come from npm:

```bash
dsh plugin --profile web add github:STARDUSTLC666/dsh-suite
```

```bash
dsh plugin --profile web remove @stardustlc/dsh-suite
```

Restart the web service afterwards. Prefer a single component? Install its own repo directly without this suite.

### Migrate an older suite installation

If the suite and all components were previously installed as direct dependencies, first upgrade the suite to 0.1.3 or later with the command above, then remove the components' direct-install records. They remain installed as suite dependencies, avoiding the `duplicate loader entry id` startup failure:

```bash
dsh plugin --profile web remove @stardustlc/dsh-docker @stardustlc/dsh-dream dsh-calendar dsh-cite dsh-code-security dsh-codex-port dsh-dingtalk dsh-email dsh-ffmpeg dsh-flakefinder dsh-hyperframes dsh-minimal-ptc dsh-ppt dsh-remotion dsh-rss dsh-slack dsh-sql dsh-voice
```

Keep your profile's `cordis.patch.yml` configuration overrides, then restart Web.

## What's inside (18)

| Line | Component | Capability |
| :-- | :-- | :-- |
| Office | dsh-email | 16 IMAP/SMTP and local-draft tools; safe HTML replies/drafts, confirmed scheduled send, Google/Outlook OAuth2, enterprise presets, bilingual multi-account settings, send approval, and opt-in email tasks |
| | dsh-calendar | CalDAV list/create/update/delete/search; month/week/agenda and drag rescheduling; ICS file/text previews, duplicate/conflict checks and connection/authorization guidance |
| | dsh-rss | RSS/Atom subscriptions + cross-feed search + incremental fetch; bilingual subscription panel, category filters, availability checks and OPML import previews/export |
| | dsh-cite | Bilingual library: DOI / BibTeX batch import, duplicate review, explicit Crossref enrichment, five citation formats (incl. IEEE) plus BibTeX and original-source backups |
| | @stardustlc/dsh-dream | Session replay → source verification → lesson review → project-rule preview, apply and rollback (privacy masking) |
| Media | dsh-ffmpeg | probe/cut/concat/encode/subtitle/frames/GIF/adjust (speed/volume/mute/rotate)/storyboard, 11 tools |
| | dsh-voice | Voice Studio workbench (300+ live voices & 10 personas, mic memo, pronunciation lexicon) + zero-key Edge / OpenAI / SiliconFlow voice cloning + `.srt` timeline dubbing, BGM auto-ducking & speaker-diarized ASR |
| | dsh-ppt | HTML slideshow and editable PPTX (13 tools, 41 native editable layouts/diagrams): `ppt_import`, images/charts, per-slide editing/undo, quality reports, opt-in AI pre-review & mock defense, branding and speaker notes; optional PNG/PDF export via official LibreOffice Kit |
| | dsh-hyperframes | HyperFrames by HeyGen's 23 skills; bilingual templates, assets, Studio previews, MP4 and source downloads |
| | dsh-remotion | Remotion React video skills; bilingual templates, assets, Studio previews, MP4 and source downloads |
| DevOps | @stardustlc/dsh-docker | Seven container tools (incl. health) + exec approval gate |
| | dsh-sql | SQLite/MySQL/PostgreSQL + v0.9+ native visual SQL settings panel & one-click connection test + read-only guard + approval gate + stats/CSV |
| | dsh-flakefinder | Flaky-test detection + quarantine manifest |
| | dsh-code-security | 40+ rule deterministic security review + SARIF |
| | dsh-codex-port | Batch-port official Codex plugins into DSH skills |
| Messaging | dsh-dingtalk | DingTalk group robot (HMAC signing) |
| | dsh-slack | 9 Slack tools (native Markdown alerts, channel history, threads, file uploads, reactions), one-click App Manifest, proxy support & two-way Socket Mode inbox |
| Presets | dsh-minimal-ptc | Minimal-PTC agent preset |

16 components provide `*_health`. PPT tools load per chat: in automation, call `skill` with `name: dsh-ppt`, then call the read-only `ppt_themes` in the next step after the skill loads. The workbench does not require this step. For minimal-ptc, check the preset picker. Some health tools contact external services or invoke local CLIs.

## Troubleshooting

Start with the component's `*_health` tool when you need more detail.

| Symptom | Cause | What to do |
|---|---|---|
| Startup fails with `duplicate loader entry id` | A component is both loaded by the suite and installed directly | Remove that component's direct-install record and keep the suite layer; see [migration](#migrate-an-older-suite-installation) |
| No update control at the bottom of the plugin details | DSH is older than 0.2.2-rc.3, the plugin release is old, or the component comes from a local/Git/alias install | Upgrade DSH, then update once in native plugin management; local and external sources keep their original method |
| An update exists but the button is disabled | Unsaved edits, a running task, an unresponsive window, or an unconfirmed previous install | Save or discard edits and wait for the task; disconnected windows can be reconfirmed in the same footer |
| "Latest release is incompatible with this environment" | The release requires a newer DSH or Node.js | The current version keeps working; upgrade the runtime and check again |
| Preferences cannot be read | `stardustlc-plugin-updates.json` in the profile is corrupt or unreadable | Automatic installation is off; repair or delete the file and restart |
| A component still fails after configuration | Accounts, external programs and network requirements belong to each component | Run its `*_health` tool and follow its output |
| Slow dependency downloads | Restricted npm network | Prefer the npm install command above, then retry with a proxy |

## On-demand tools

Since 0.16.0, Suite shows tool groups per conversation by default. Human text like “check mail and calendar” or an exact tool name can match in the current step. Keyword matches are approximate. The model can request one or more groups with `suite_use({ groups: ['email', 'calendar'] })`, then use them in the next step. In PTC call `tools.suite_use` within `run_code` and use the expanded SDK on the next call. PPT still uses `skill({ name: 'dsh-ppt' })`. Active groups survive resume and stay separate across conversations.

Only model-facing declarations change. All 18 components, workbenches, services, approvals and permissions remain in place. Automated agents without human input, unsupported hosts and presets without access to the discovery tool keep their original lists. Opting out disables Suite group filtering, not PPT’s own skill gate: its 13 tools remain session-scoped. To opt out, append this entry to the profile's `cordis.patch.yml` and restart.

```yaml
- id: suite-on-demand
  disabled: true
```

## Configuration

Override any component by its id in your profile's `cordis.patch.yml`.

## Development

The end-to-end check requires npm access, an official DSH CLI, FFmpeg and ffprobe. It installs the candidate into an isolated Web profile and runs full and on-demand modes with a scripted local model and read-only permissions. The metric is serialized tool JSON bytes. Token counts and startup latency are unmeasured. Optionally pass `--baseline` with a pre-change smoke report.

```bash
npm pack --ignore-scripts
pnpm verify:demand --cli /path/to/@deepseek-ai/dsh/lib/bin.js --tarball ./stardustlc-dsh-suite-0.16.1.tgz --report ../.harness-validation/demand.json
```

```bash
pnpm install
pnpm test   # suite manifest/docs, offline environment and shared updater regression tests
```

Place the 18 component checkouts beside `dsh-suite`, with development dependencies already installed and Harness already built. The verifier discovers components from `cordis.patch.yml`, rebuilds with each local TypeScript compiler and runs top-level unit tests. It never runs an installation command.

```bash
node scripts/verify-local.mjs --harness-root C:/path/to/deepseek-harness --report ../.harness-validation/offline-report.json
node scripts/verify-local.mjs --harness-root C:/path/to/deepseek-harness --contracts-only --json
node scripts/smoke-harness.mjs --harness-root C:/path/to/deepseek-harness --contract-report ../.harness-validation/offline-report.json --report ../.harness-validation/smoke-report.json
node scripts/smoke-harness.mjs --harness-root C:/path/to/deepseek-harness --install-tarballs ../.harness-validation/tarballs.json --contract-report ../.harness-validation/offline-report.json --report ../.harness-validation/install-report.json
node scripts/smoke-harness.mjs --harness-root C:/path/to/deepseek-harness --install-tarballs ../.harness-validation/tarballs.json --registry-components --registry-suite --contract-report ../.harness-validation/offline-report.json --report ../.harness-validation/registry-report.json
```

`--workspace-root` selects the parent of the component repositories. `--report` saves JSON, `--json` prints only JSON, and failures return a nonzero exit status. `--contracts-only` validates existing `lib/` artifacts without rebuilding or running unit tests.

Use `--install-tarballs` before release to test installation. The report must contain `{ "ok": true, "packages": [{ "name", "version", "tarball", "integrity" }] }` for the suite and all 18 components, with `sha512-...` integrity values. Only the temporary profile redirects those versions to local tarballs. The official CLI installs the suite; verification requires transitive component dependencies, no duplicate profile layers, successful startup, the complete registry and PTC mounting. Dependency installation can contact npm; this mode is not an offline test.

Contracts use the selected Harness's real `ToolRuntime` and `SkillRegistry`: required service declarations, all parameter/output schemas, skill registrations and collisions, both PTC SDKs, and the execution/rendering of 16 health fixtures plus `ppt_themes`. Legacy-host checks cover the retired directory format. On 0.1.7, startup verification checks declarative preset registration and module resolution. Startup verification also mounts it in a real agent, requiring `run_code` as the model entry point and retention of plugin tools and the shell. Only these read-only output samples are executed; other business workflows rely on the component unit tests and mocked dependencies.

HyperFrames and Remotion also undergo a real registry regression: remove one registered skill and require unhealthy status, then restore the matching registration and require healthy status. The startup smoke check executes both health tools and requires all bundled skills to be active.

Child environments omit service credentials and put HOME, DSH_HOME, CODEX_HOME and temporary files under workspace `.harness-validation/`. A Node preload permits loopback mock servers and blocks external fetch/TCP/UDP. It prevents accidental network access by trusted tests; it is not an OS sandbox. Test names containing `integration`, `live` or `e2e` are excluded and reported. Voice synthesis is opt-in via that component's `pnpm test:integration`. Crossref and subprocess version probes use fixtures, so `fixtureOk` does not describe live service readiness.

Run directories and reports remain available for inspection. `smoke-harness.mjs` covers real CLI startup, all components loaded together, Web HTTP and authentication, and compares every tool and skill against `--contract-report`. Add `--extra-plugin C:/path/to/modlens` to include a locally installed Modlens. These development scripts are used from the source checkout and are not shipped in the suite's patch-only npm package.

## License

MIT (all components are MIT in their own repos). The optional LibreOffice Kit renderer used by PPT is MPL-2.0; preserve its license and third-party notices when enabling or redistributing it. See the [PPT integration notes](https://github.com/STARDUSTLC666/dsh-ppt/blob/master/docs/LIBREOFFICE-INTEGRATION-2026-10-01.md).
