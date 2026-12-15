# Changelog

All notable changes to KnotTrace are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions align with `tauri.conf.json` and workspace `Cargo.toml`.

## [Unreleased]

### Planned

- (none — Path Truth utility eval ships in **v1.11.2**)

## [1.11.2] - 2026-12-15

Share patch — Path Truth utility eval (E1–E3): live-watch Overview bridge, bufferbloat/SQM/Wi‑Fi copy, evidence discoverability. Still indicators, not AV.

### Added

- **Live watch → Overview soft bridge (E1)** — after Stop/auto-stop, one session tip for actionable samples + Open Live watch ([plan](docs/product-plan-next-eval-loop-2026-12.md))
- **Evidence discoverability (E3)** — GlobalSearch jumps to Stability / Link / Integrity / Throughput / Tunnel / Upstream; Path start-here “Also check” related chips

### Changed

- **Signal surfacing polish (E2)** — bufferbloat summaries name SQM/QoS; Stability and Link panels add “What this suggests”; clearer Wi‑Fi quality issue copy

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Pre-share: `bash scripts/community-gate.sh` · assets: `bash scripts/verify-release-assets.sh v1.11.2`
- Still not AV/EDR; no new probe engines or ping-farm charts
- Share plan: [product-plan-share-patch-1-11-2-2026-12.md](docs/product-plan-share-patch-1-11-2-2026-12.md)

## [1.11.1] - 2026-12-15

Share patch — Advanced Network **Live latency watch** (manual TCP/DNS samples), tryout DX, search jump. Still indicators, not AV.

### Added

- **Live latency watch** — Advanced Network Start/Stop panel: gateway · internet · DNS TCP/DNS samples (~2s), sparkline, soft next-step tips; auto-stops after 60 samples ([plan](docs/product-plan-live-latency-watch-2026-12.md))
- **Global search → Live watch** — opens Network Advanced and scrolls to the live watch section

### Changed

- **Desktop README tryout DX** — document `cd apps/desktop` before `npm install` (no root `package.json`)

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Pre-share: `bash scripts/community-gate.sh` · assets: `bash scripts/verify-release-assets.sh v1.11.1`
- Still not AV/EDR; samples are TCP connect / DNS query — not ICMP ping or a speed boost
- Share plan: [product-plan-share-patch-1-11-1-2026-12.md](docs/product-plan-share-patch-1-11-1-2026-12.md)

## [1.11.0] - 2026-11-07

Share release — desktop hub UI: frameless chrome, Overview trust, cross-page harmony, interactive Script risk. Still indicators, not AV.

### Added

- **Custom window chrome** — frameless TitleBar with drag region and window controls ([design](specs/backend/custom-window-chrome-design.md))
- **Overview score hero** — centered ring, metric strip, CTA below hero ([spec](docs/frontend-spec-overview-hero-sections-2026-11.md))
- **Overview trust reconciliation** — good latency score no longer says “Looking good” when Path or Protect needs attention ([spec](docs/frontend-spec-overview-trust-2026-11.md))
- **Settings hub** — category rail + focused preference panes ([spec](docs/frontend-spec-settings-hub-2026-11.md))
- **Protect Process review** — honest apply + acknowledge pass for review items ([design](specs/backend/protect-review-pass-design.md))
- **Script risk interactive** — one-click Allow & scan, result cards (Reveal / Copy), What to do next guidance without quarantine ([spec](docs/frontend-spec-script-risk-interactive-2026-11.md))

### Changed

- **Hub polish** — stage rim, rail active glow, page enter / stagger, primary CTA treatment ([spec](docs/frontend-spec-hub-polish-2026-11.md))
- **Cross-page hub harmony** — Network Quick link snapshot + path teaser; DNS/Connect primary CTAs; Protect/Script risk section chrome ([spec](docs/frontend-spec-pages-hub-harmony-2026-11.md))
- **Global search** — portal overlay so hub-shell stacking no longer detaches the palette under the stage

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Pre-share: `bash scripts/community-gate.sh` · assets: `bash scripts/verify-release-assets.sh v1.11.0`
- Still not AV/EDR; Script risk remains indicators + guidance only (no kill/delete)
- Share plan: [product-plan-share-1-11-0-2026-11.md](docs/product-plan-share-1-11-0-2026-11.md)

## [1.10.2] - 2026-11-07

Share patch — path / exit clarity for proxy·VPN power users (P1–P3 · U1–U3 · L1). Still indicators, not AV.

### Changed

- **Site / geo Quick playbook (P1)** — on `partial_site_failure`, Quick names local / DNS / active path / destination-or-policy and ranks one primary next step; Advanced Path evidence unchanged ([design](specs/backend/site-geo-quick-playbook-design.md))
- **Path / exit journal (P2)** — Overview Quick/Advanced compact recent history (active path, egress IP, shape, grade); trends project `active_path` from stored path-break ([design](specs/backend/path-exit-journal-design.md))
- **Tunnel ∩ bufferbloat Quick (P3)** — when tunnel path and moderate/severe bufferbloat both show, one combined hero/next-step line (not only one factor) ([design](specs/backend/tunnel-bufferbloat-overlap-design.md))
- **Connect unsupported honesty (U1)** — no controllable proxy API → diagnosis-only empty state (what is still measured); Switch only when a real recommendation exists ([design](specs/backend/connect-unsupported-honesty-design.md))
- **Path evidence focus (U2)** — Advanced Network Path: one start-here panel; other path cards quiet accordion; drop duplicate Path Run-check CTA ([design](specs/backend/path-evidence-focus-design.md))
- **Tryout one-liner (U3)** — COMMUNITY job line + dismissible Overview tip: path truth, not speed boost ([design](specs/backend/tryout-one-liner-design.md))
- **Probe-language honesty (L1)** — Quick prefers localized shape summaries; zh-Hans labels remaining English probe text (“英文测量原文”) on Advanced diagnosis/path/stability ([design](specs/backend/probe-language-honesty-design.md))

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Pre-share: `bash scripts/community-gate.sh` · assets: `bash scripts/verify-release-assets.sh v1.10.2`
- Still not AV/EDR; CompanionShell device L3 remains parked
- Charter: [product-plan-path-exit-clarity-2026-11.md](docs/product-plan-path-exit-clarity-2026-11.md) · share plan: [product-plan-share-patch-1-10-2-2026-11.md](docs/product-plan-share-patch-1-10-2-2026-11.md)

## [1.10.1] - 2026-11-06

Share patch — desktop trust + Path Truth Quick honesty (A1–B3). Still indicators, not AV.

### Added

- **Advanced Network section nav (A2)** — sticky Link / Path / Integrity / Throughput jump pills; Quick Network unchanged

### Changed

- **Empty / failure CTAs (A1)** — one primary action on export-without-report, integrity/path empty, check retry, Protect needs-check, script-risk empty, trends/next-steps
- **Next-step ranking (B1)** — shared Quick/Advanced planner ranks by diagnosis confidence + shape; drops low-confidence clutter; Connect/DNS Assist only when eligible (`page_start` still offers DNS review)
- **Captive + bufferbloat Quick (B2)** — hotspot sign-in / Network guidance (no DNS-first); under-load lag named as bufferbloat in Quick hero and next steps
- **Settings & chrome (A3)** — Quick header drops monitor toggle (Settings owns it); Overview Quick no longer doubles Run check; next-step / hero copy in en + zh-Hans
- **Tunnel / Tor Quick honesty (B3)** — Path teaser expectation when VPN/Tor/proxy active; local-OK tunnels get “slower is expected” next steps (Network only, no Connect speed CTA)

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Pre-share: `bash scripts/community-gate.sh` · assets: `bash scripts/verify-release-assets.sh v1.10.1`
- Still not AV/EDR; CompanionShell device L3 remains parked
- Charter: [product-plan-desktop-trust-path-truth-2026-11.md](docs/product-plan-desktop-trust-path-truth-2026-11.md) · share plan: [product-plan-share-patch-1-10-1-2026-11.md](docs/product-plan-share-patch-1-10-1-2026-11.md)

## [1.10.0] - 2026-11-03

Share release — consumer UX calm path + bounded script-risk scan (still indicators, not AV).

### Added

- **Quick / Advanced UI** — sidebar density toggle (default Quick); Overview and Network progressive disclosure without removing Path Truth depth
- **Settings** — dedicated page for theme, language, density, and Protect opt-ins
- **i18n** — English + Simplified Chinese JSON locales with in-app language toggle
- **Atmosphere / bento Overview** — teal–sky theme tokens, shell gradient, Quick bento layout and motion
- **Protect consumer-calm** — trust hero + review list; jargon moved behind Advanced / details
- **Script risk scan (bounded)** — on-demand Protect scan over persistence, process sample, and capped user folders for script / mining-like **indicators** only (consent; not antivirus)

### Fixed

- **Card border hairline** — rounded cards no longer show a top-border stroke past the corner in WebView2 (clip + drop inset highlight / hover translate)

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Pre-share: `bash scripts/community-gate.sh` · assets: `bash scripts/verify-release-assets.sh v1.10.0`
- Still not AV/EDR; CompanionShell device L3 remains parked

## [1.9.3] - 2026-11-03

Share patch — opt-in suspicious activity indicators (script-host persistence / mining-like heuristics).

### Added

- **Suspicious activity indicators (opt-in)** — Protect toggle for script-host persistence + mining-like process heuristics on the integrity board (indicators only; not antivirus)

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Pre-share: `bash scripts/community-gate.sh` · assets: `bash scripts/verify-release-assets.sh v1.9.3`
- Still not AV/EDR; CompanionShell device L3 remains parked

## [1.9.2] - 2026-11-03

Share patch — multi-OS in-app updater in the release pipeline + release-ops polish.

### Added

- **Multi-OS updater** — single-writer `latest.json` for Windows + Linux AppImage + macOS (`scripts/build-updater-manifest.sh`); release job merges after desktop builds
- **Release ops polish** — LF `.gitattributes` for shell scripts; offline updater sig fixtures in community gate / CI

### Changed

- In-app update honesty: desktop multi-OS (no longer Windows-primary); CompanionShell device L3 still parked

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Pre-share: `bash scripts/community-gate.sh` · asset check: `bash scripts/verify-release-assets.sh v1.9.2`

## [1.9.1] - 2026-11-02

Community-readiness share tag — reliability gates and honest public entry without claiming hand-tested every surface.

### Added

- **R1** — `./scripts/reliability-gate.sh` (core tests + desktop check + frontend build)
- **R4** — `./scripts/headless-regression.sh` (`network-probe check --json --fast` + optional `--bundle` key asserts)
- **C1–C2** — [COMMUNITY.md](docs/COMMUNITY.md) tryout kit; GitHub issue templates (bug / feedback / config)
- **R2** — Failure UX: check failure banner with retry, export-without-report copy, integrity empty honesty, updater error + Releases CTA

### Changed

- **C3** — README / COMMUNITY / platform-support / release notes mark CompanionShell as desktop preview + mobile packaging with device proof pending
- **R3** — Check-path panic hygiene: DNS integrity evidence collection prefers Result over unwrap

### Notes

- Feedback: [issue templates](https://github.com/Dendro-X0/KnotTrace/issues/new/choose)
- Desktop installers verified on prior [v1.9.0](https://github.com/Dendro-X0/KnotTrace/releases/tag/v1.9.0); mobile APK/IPA remain skipped until signing + device L3

## [1.9.0] - 2026-10-30

### Added

- **Cross-platform expansion track** — [product-plan-cross-platform-capability-2026-10.md](docs/product-plan-cross-platform-capability-2026-10.md)
- **A1** — Path Truth OS matrix; process↔egress best-effort on Linux (`ss`) / macOS (`lsof`)
- **A2** — Local-caps observe on Linux/macOS (repair remains Windows-only)
- **A3** — Integrity-board kinds mapped into Protect alerts
- **B1–B3** — Thin CompanionShell (fast check, path-break, integrity, diagnostic export); desktop preview `?companion=1`; Android/iOS packaging via `cfg(mobile)` — **device L3 proof pending** (do not claim phone readiness)
- **C1** — Hosts file + system proxy change timeline (`config_watch_*`)
- **C2** — WAN-facing vs LAN listener scope on the integrity board
- **C3** — Wi‑Fi noise floor / TX-retry indicators where the OS reports them
- **C4** — Opt-in startup network-agent scan (Protect toggle; HKCU Run / XDG autostart / LaunchAgents)
- Specs: [hosts-proxy-timeline-design.md](specs/backend/hosts-proxy-timeline-design.md), [mobile-companion-design.md](specs/backend/mobile-companion-design.md), [autoruns-design.md](specs/backend/autoruns-design.md), [frontend-spec-mobile-companion.md](docs/frontend-spec-mobile-companion.md)

### Changed

- START-HERE and platform-support matrix cover new Path Truth / integrity / companion surfaces

## [1.8.1] - 2026-10-30

### Added

- **Band 3E** — opt-in process ↔ egress correlation (Protect toggle; Windows TCP session sample toward current egress/proxy)
- **Config-change timeline** in diagnostic bundle — DNS / local-caps / MTU backups and recent auto-protect log
- **Linux/macOS trusted-root snapshots** for integrity cert-store deltas
- **AI explain 4C** — provider presets, copy reply, clear session reply
- Spec: [process-egress-design.md](specs/backend/process-egress-design.md)

## [1.8.0] - 2026-10-30

### Added

- **Path Truth (Bands 1–5)** — path-break classifier, novice Overview + diagnostic bundle export, integrity/exposure board, opt-in local + cloud AI explain, egress anomaly timeline
- **Band 3D** — gateway ARP MAC snapshot and Windows trusted-root fingerprint; history enrich flags ARP churn and cert-store deltas as indicators only
- **Headless CLI** — `network-probe check --json` (`--fast`/`--full`, `--explain`, `--bundle`) for agents and power users
- **GUI click-smoke** — WebView2 CDP script (`npm run smoke:gui`) for Overview/Network Path Truth panels
- Specs: [product-plan-path-truth-2026-10.md](docs/product-plan-path-truth-2026-10.md), [path-break-classifier-design.md](specs/backend/path-break-classifier-design.md), [diagnostic-bundle-design.md](specs/backend/diagnostic-bundle-design.md), [integrity-board-design.md](specs/backend/integrity-board-design.md), [ai-explain-design.md](specs/backend/ai-explain-design.md), [egress-timeline-design.md](specs/backend/egress-timeline-design.md), [cli-check-design.md](specs/backend/cli-check-design.md)

### Changed

- Integrity board honesty list drops ARP/cert “not checked” lines when snapshots observe successfully
- Development docs cover L3 probe smoke and CDP GUI click-smoke

## [1.7.1] - 2026-08-06

### Fixed

- **Update banner** — IPC now uses snake_case so versions and **Install update** / **Get update** work; empty “vundefined” and dead Get update clicks
- **Update check errors** — surface GitHub reachability failures (proxy/VPN) instead of failing silently
- **GitHub diagnosis** — single-host GitHub/API failures under proxy or VPN emit an explicit bottleneck (git HTTPS / port 443), not only majority site-failure cases
- Specs: [updater-github-diagnosis-investigation.md](specs/backend/updater-github-diagnosis-investigation.md), [updater-github-diagnosis-design.md](specs/backend/updater-github-diagnosis-design.md)

## [1.7.0] - 2026-07-31

### Added

- **Wi‑Fi signal facts (L7)** — SSID, signal %, channel/band/radio on Link panel; weak-signal diagnosis and recommendations
- **Local repair companion (L8)** — opt-in Flush DNS / Renew DHCP / Restart adapter on Network (works when internet is down); never Protect auto-apply
- Specs: [wifi-signal-design.md](specs/backend/wifi-signal-design.md), [offline-local-repair-design.md](specs/backend/offline-local-repair-design.md)

## [1.6.0] - 2026-07-16

### Added

- **DNS Assist on macOS and Linux (L1)** — apply/restore via `networksetup` (macOS) and `nmcli` / `resolvectl` (Linux), with the same backup + verify + auto-rollback flow as Windows
- **Link facts (L2)** — negotiated speed/duplex via Windows `Get-NetAdapter`, Linux sysfs, and macOS `networksetup -getMedia`; Network page Link panel; diagnosis for capped Ethernet, half-duplex, and prefer-Ethernet-over-Wi‑Fi
- **Windows local caps (L3)** — detect TCP receive-window auto-tuning and NIC power-saving; opt-in reversible repair on the Network page (never auto-applied)
- **Tunnel path compare (L4)** — Direct vs system proxy vs Tor SOCKS samples with honest expectation copy (Tor is not for speed); Network Tunnel compare panel
- **Upstream pool proof (L5)** — claim grades (active path vs pool poor) from expanded proxy verification domains + history recurrence; Overview/Network panels; Next Steps refuse node thrashing when pool claim is High
- **MTU assist (L6)** — opt-in reversible interface MTU clamp when path fragmentation risk and tunnel/proxy are both evidenced (Windows / macOS / Linux); never Protect auto-apply
- Specs: [local-first-improvement-roadmap.md](specs/backend/local-first-improvement-roadmap.md), [link-facts-design.md](specs/backend/link-facts-design.md), [windows-local-caps-design.md](specs/backend/windows-local-caps-design.md), [tunnel-path-compare-design.md](specs/backend/tunnel-path-compare-design.md), [upstream-pool-quality-design.md](specs/backend/upstream-pool-quality-design.md), [mtu-assist-design.md](specs/backend/mtu-assist-design.md)

### Changed

- **Product posture** — README / START-HERE emphasize local-first assists and honest upstream proof over implied proxy “speed improve”
- **DNS Assist docs** — platform matrix and onboarding state apply/restore on Windows, macOS, and Linux
- **Platform support** — documents Link facts, Local caps, Tunnel compare, Upstream pool proof, and MTU assist

## [1.5.0] - 2026-07-14

### Added

- **Do Not Disturb** — Protect-page toggle that keeps monitoring and auto-protect running while suppressing all OS notifications
- **Tray Do Not Disturb** — checkable tray menu item; tooltip shows `DND` when silence is on
- **Auto-protect audit log** — recent automatic DNS/proxy actions on the Protect page with rollback hints
- **Notification digest** — optional coalesced OS summary instead of one toast per alert
- **Quiet hours** — optional local time window that silences OS notifications (overnight ranges supported)
- **Global search** — sidebar search and `Ctrl+K` / `⌘K` (also `/`) to jump pages or run a health check
- Spec: [do-not-disturb-design.md](specs/backend/do-not-disturb-design.md)
- Roadmap: [v1.5-silence-control-roadmap.md](specs/backend/v1.5-silence-control-roadmap.md) — silence & control theme

### Fixed

- Sidebar horizontal separators no longer overflow the rail (`w-full` + horizontal margin)

## [1.4.2] - 2026-07-07

### Added

- **Android and iOS release jobs** — signed APK and IPA artifacts on tag pushes (requires mobile signing secrets)
- **Explicit light/dark themes** — Light, Dark, and System modes with a sidebar toggle; preference persisted locally
- Docs: [mobile-signing.md](docs/mobile-signing.md) — self-signed install policy and CI secret setup

### Changed

- **Sidebar navigation** — Clash-style full-width rectangular tabs with a compact 220px rail
- **UI surfaces** — subtle gradient backgrounds on shell, sidebar, and cards in both themes
- **Silent background checks** — automated health checks run without flashing a console on Windows; system notifications fire only when real network issues are detected (not routine untrusted-network advisories)
- Release notes list Android and iOS install artifacts

### Fixed

- Theme no longer relies solely on OS `prefers-color-scheme`; user choice overrides system when set
- Windows subprocess probes (`ping`, PowerShell DNS assist) use `CREATE_NO_WINDOW` so release builds stay silent during background checks

## [1.4.1] - 2026-07-07

### Added

- **Multi-platform release builds** — GitHub Actions now publishes Linux (AppImage, `.deb`, `.rpm`) and macOS (`.dmg`, `.app.tar.gz`) installers alongside Windows
- Release and platform docs updated for desktop + planned mobile paths

### Fixed

- **NSIS installer icon** — Windows setup executable now uses the KnotTrace logo instead of the default Tauri installer icon
- Regenerated `icon.ico` / `icon.icns` from the master icon asset

### Changed

- Linux release job uses Ubuntu 22.04 with Tauri v2 WebKitGTK 4.1 build dependencies
- Only the Windows release job generates `latest.json` updater metadata to avoid cross-job overwrites

## [1.4.0] - 2026-07-07

### Added

- **Symptom-aware slow-speed diagnosis** — `slowdown_shape`, confidence, and primary bottleneck ranking in `network-core`
- **Proxy path report** — parallel proxy vs direct HTTPS probes on verification domains; provider-side failure detection when sites fail only on the proxy path
- **Site reachability error taxonomy** — timeout, connection reset, TLS, HTTP blocked, proxy, and DNS error kinds on probe results
- **Fast / full check profiles** — manual checks use a fast profile; background monitor uses a full profile with richer probes
- **Overview next steps** — shape-aware guidance panel with links to Connect and Network pages
- **Proxy path panel** — side-by-side proxy vs direct results on the Network page
- **Trend recurrence** — recurring slowdown patterns and DNS integrity mismatch counts in history trends
- **Benchmark shape tags** — snapshots record the active slowdown shape at save time
- Docs: [slowdown-factors.md](docs/slowdown-factors.md), [slow-speed-triage.md](docs/slow-speed-triage.md)
- Spec: [slow-speed-diagnosis-v1.3.x.md](specs/backend/slow-speed-diagnosis-v1.3.x.md)

### Changed

- **Protect alerts** — incorporate slowdown shape context (proxy path, partial site failure, DNS integrity)
- **Health check orchestration** — parallel probe stages via `tokio::join!`
- **Unified scroll styling** — single `ScrollArea` component with `.app-scroll` thin scrollbar across panels and page scroll
- **Overview layout** — diagnosis card, trends, and protect alerts use consistent scroll regions without flex height locking

### Fixed

- Overview and Protect panels no longer clip diagnosis hints or alerts without a working scroll region
- Layout overlap regression where Trends and Recent checks painted over Diagnosis & benchmarks

## [1.3.0] - 2026-07-07

### Added

- **Public egress IP probes** — multi-provider IP detection with confidence scoring (Win/macOS/Linux)
- **Guest/public network context** — classifies hotel/café Wi-Fi, cellular, and captive portals
- **Network recommendations** — guidance panel without forced WiFi/VPN/proxy changes
- **Tor egress comparison** — compares system path vs Tor SOCKS when reachable
- Spec: [`specs/backend/public-network-egress-v1.3.md`](specs/backend/public-network-egress-v1.3.md)

### Changed

- **Protect defaults** — proxy node auto-switch and site-access recovery now **opt-in** (off by default)
- Guest Wi-Fi on private gateways is treated as **untrusted** even when tagged `home_lan`

## [1.2.0] - 2026-07-07

### Added

- **Site reachability probes** — HTTPS checks on verification domains to detect proxy/path blocks
- **Connectivity recovery (smart protect)** — auto DNS on integrity poisoning; auto proxy switch on site failures
- Protect toggles: `auto_recover_dns_integrity`, `auto_recover_site_access`
- Spec: [`specs/backend/connectivity-recovery-v1.2.md`](specs/backend/connectivity-recovery-v1.2.md)
- `scripts/setup-github-signing-secret.sh` / `.ps1` — configure `TAURI_SIGNING_PRIVATE_KEY` on GitHub

### Changed

- CI skips doc-only pushes; faster Linux Rust checks; Android release moved to manual workflow
- Signing docs: password secret optional when key has no passphrase

## [1.1.1] - 2026-07-07

### Added

- `scripts/fix-knottrace-icons.py` — regenerate Tauri icons without white canvas bleed

### Changed

- **Responsive layout** — sidebar, overview grids, and header adapt to narrow and wide window sizes
- **Flatter sidebar tabs** — single-row nav pills instead of tall two-line cards
- **Minimum window size** lowered to 380×520 for small-screen layouts

### Fixed

- **App icon** — title bar and taskbar no longer show white corners on the KnotTrace logo
- **Proxy-aware health checks** — internet probe degrades gracefully behind Clash/Mihomo system proxy

## [1.1.0] - 2026-07-06

### Added

- **Signed in-app updates** — download, verify (minisign), install, and restart via Tauri updater
- **OSS signing workflow** — `scripts/generate-updater-keys.sh`, `docs/updater-signing.md`, CI secrets
- **Android release job** (optional) — enable with repo variable `ENABLE_ANDROID_RELEASE=true`
- Mobile updater capability file for Android/iOS builds

### Changed

- Update banner offers **Install update** when signed `latest.json` is available; falls back to GitHub otherwise

## [1.0.0] - 2026-07-06

### Added

- **KnotTrace** rebrand — minimalist logo, new app name, window title, and tray
- **In-app update checker** — compares your version to the latest GitHub release
- **Smart protect defaults** — auto DNS and proxy improvements on untrusted/poor networks
- Proxy-aware internet probes (SOCKS5 fallback for Clash/Mihomo system proxy)

### Changed

- Version display in sidebar; installer filenames now match `tauri.conf.json` version
- Protect alerts use plain language; fewer manual action buttons when auto-fix is on
- Local data folder: `%LOCALAPPDATA%/KnotTrace/` (legacy `NetworkCompanion` still read)

## [0.9.1] - 2026-07-06

### Fixed

- Health checks no longer fail entirely when direct internet TCP is blocked by system proxy
- Internet latency measured via proxy path (SOCKS5) when Clash/Mihomo is active

## [0.9.0] - 2026-07-06

### Added

- **On-demand throughput test** — user-triggered download/upload sample via Cloudflare endpoints (configurable size cap; not part of background monitor)
- **Proxy path comparison** — delay-test nodes in a Connect Assist proxy group via Mihomo/sing-box Clash API
- Network page **Throughput & proxy paths** panel

### Changed

- Tor and diagnosis copy generalized (no app-specific integrations)
- Release documentation under `docs/` and version alignment to 0.9.0

## [0.8.0] - 2026-07-06

### Added

- **Network diagnosis** — bottleneck hints from probes (Wi‑Fi, VPN, proxy, Tor, DNS, loss, integrity)
- **Benchmark snapshots** — save before/after metrics with optional external Speedtest Mbps fields
- **Stability probes** — bufferbloat-lite (latency under load) and path MTU hints on health checks
- **Tor awareness** — detect local Tor SOCKS (`127.0.0.1:9050` / `9150`) and surface routing context in diagnosis
- Overview diagnosis card and benchmark panel

## [0.7.0]

### Added

- **DNS integrity** — compare local resolver answers against trusted public DNS
- Integrity trend chart and configurable verification domains
- Protect alerts for suspicious DNS integrity states

## [0.6.0]

### Added

- **Auto-protect policies** — opt-in automatic DNS Assist and/or Connect Assist (10 min cooldown)
- Trend charts for health score, DNS latency, and internet latency from SQLite history

## [0.5.0]

### Added

- **Protect mode** — trust classification, protect alerts, desktop notifications, policy toggles

## [0.4.0]

### Added

- **Connect Assist** — Mihomo/sing-box discovery and recommended proxy switching

## [0.3.0]

### Added

- **DNS Assist** — reversible DNS resolver improvements on Windows
- Background health monitor, system tray, and desktop shell (Tauri v2 + React)

[1.11.2]: https://github.com/Dendro-X0/KnotTrace/compare/v1.11.1...v1.11.2
[1.11.1]: https://github.com/Dendro-X0/KnotTrace/compare/v1.11.0...v1.11.1
[1.11.0]: https://github.com/Dendro-X0/KnotTrace/compare/v1.10.2...v1.11.0
[1.10.2]: https://github.com/Dendro-X0/KnotTrace/compare/v1.10.1...v1.10.2
[1.10.1]: https://github.com/Dendro-X0/KnotTrace/compare/v1.10.0...v1.10.1
[1.10.0]: https://github.com/Dendro-X0/KnotTrace/compare/v1.9.3...v1.10.0
[1.9.3]: https://github.com/Dendro-X0/KnotTrace/compare/v1.9.2...v1.9.3
[1.9.2]: https://github.com/Dendro-X0/KnotTrace/compare/v1.9.1...v1.9.2
[1.9.1]: https://github.com/Dendro-X0/KnotTrace/compare/v1.9.0...v1.9.1
[1.9.0]: https://github.com/Dendro-X0/KnotTrace/compare/v1.8.1...v1.9.0
[1.8.1]: https://github.com/Dendro-X0/KnotTrace/compare/v1.8.0...v1.8.1
[1.8.0]: https://github.com/Dendro-X0/KnotTrace/compare/v1.7.1...v1.8.0
[1.7.1]: https://github.com/Dendro-X0/network/compare/v1.7.0...v1.7.1
[1.7.0]: https://github.com/Dendro-X0/network/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/Dendro-X0/network/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/Dendro-X0/network/compare/v1.4.2...v1.5.0
[1.4.2]: https://github.com/Dendro-X0/network/compare/v1.4.1...v1.4.2
[1.4.1]: https://github.com/Dendro-X0/network/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/Dendro-X0/network/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/Dendro-X0/network/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/Dendro-X0/network/compare/v1.1.1...v1.2.0
[0.9.0]: https://github.com/Dendro-X0/network/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/Dendro-X0/network/compare/v0.7.0...v0.8.0
