# Changelog

## 0.2.15 (2027-01-02)

- Update semver to 7.8.6 for release range checks (GHSA-rfgr-cjwv-66j6). No settings or API changes.

## 0.2.14 (2026-12-28)

- Limit status polls and background checks to managed package names, including Suite. Verify installs and restores by package name. Older hosts that ignore the filter still use the same local checks. [#3](https://github.com/STARDUSTLC666/dsh-suite/issues/3)
- Migrate existing update coordinators to host revision 9 after active work settles.

## 0.2.13 (2026-12-26)

- Use the Cordis 4.2 root symbol in the host and browser so update registration no longer requests an undeclared service on DSH 0.3. Keep support for the Cordis 4.1 root property.

## 0.2.12 (2026-12-12)

- Cancel background requests per plugin, including stale automatic refreshes. Keep other plugins and manual checks running.
- Size the cache for the complete supported package list and ignore malformed rows on startup.

## 0.2.11 (2026-11-28)

- Ignore out-of-order status responses so a delayed poll cannot roll back a newer update check or job status in plugin details.
- Recognize Blender Studio as an independent plugin, including when Suite is active. Open its own repository and release notes from the update controls.

## 0.2.10 (2026-11-20)

- Remove the shared `shell.overlay` update reminder, success/error cards and legacy floating fallback, including their state and styles. Keep update controls and outcomes in plugin detail pages and workbenches.
- Advance browser UI revision to 11 so a loaded older controller releases its single client after an active installation settles, preserving participants and draft guards. Opening an unmounted footer now quietly returns `false`.
- Preserve manual checks, installation consent, automatic-update preferences, heartbeat protection, stale-check recovery, release notes and package diagnostics. Replace floating-card tests with negative registration coverage and page-control regressions.

## 0.2.9 (2026-11-20)

- Advance the host coordinator revision so a running 0.2.7/0.2.8 coordinator safely hands over to the cancellation fixes after active installation/check work settles. Preserve participants, client guards, recent outcome and pending restart state.
- Extend the existing migration regression to cover the immediately preceding host revision as well as older coordinators. Includes all 0.2.8 cancellation and response cleanup fixes.

## 0.2.8 (2026-11-20)

- Recheck cancellation after asynchronous idle checks and before entering native update or fallback removal/installation. If a fallback already removed the old version, cancellation still restores it.
- Observe already-started transport promises on pre-aborted operations so late transport failures cannot become unhandled rejections. Pre-aborted registry and changelog requests do not start a fetch.
- Cancel unread error responses before registry fallback or returning unavailable notes.
- Preserve public update controls, opt-in preferences, package allowlists, compatibility checks and recovery behavior. Six new regressions cover the cancellation and cleanup paths.
