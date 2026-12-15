# Start here

KnotTrace is a **Tauri v2 desktop app** for connection health monitoring, symptom-aware diagnosis, and **local-first** reversible network assists.

Product direction: fix what is on the machine (DNS, link, OS caps, MTU) first; tell the truth about Tor/VPN overhead; **prove** when a proxy upstream/pool is the limit — do not fake Mbps gains. See [local-first-improvement-roadmap.md](../specs/backend/local-first-improvement-roadmap.md).

## What it does

| Page | Purpose |
|------|---------|
| **Overview** | Health score, fast/full check, diagnosis, **Path break**, **Integrity**, **Egress timeline**, **path/exit journal**, local/cloud **Explain**, diagnostic export, upstream pool, ranked next steps, trends, benchmarks |
| **DNS Assist** | Recommend and apply a faster DNS resolver (Windows, macOS, Linux) |
| **Connect** | Discover Mihomo/sing-box API and switch proxy nodes (manual / Protect opt-in); diagnosis-only when no controllable API |
| **Protect** | Trust level, alerts, notifications, opt-in auto-apply, **process↔egress** opt-in |
| **Network** | Environment, Link (+ Wi‑Fi), Local repair, Local caps (Windows), MTU assist, Path (start-here focus + quiet accordion), Integrity, **Live latency watch** (manual TCP/DNS samples), Egress timeline, Tunnel compare, proxy path + upstream pool, probes, throughput |

**Default posture:** observe first. The background monitor runs full health checks; manual checks use a faster profile. DNS, Connect, MTU, and local-caps changes stay manual unless you enable Protect auto-apply (DNS/proxy only — **never** MTU or local caps). Proxy path / upstream pool proof is detect-only — it does not switch nodes for you.

## First five minutes

1. Run `npm run tauri dev` (see [development.md](./development.md)) or install a release build (see [release.md](./release.md) / [COMMUNITY.md](./COMMUNITY.md)).
2. Open **Overview** — wait for the first health check (tray shows status). UI defaults to **Quick** mode; a dismissible tip states the job is **path truth**, not a speed boost.
3. Read the score and ranked next steps; Path / Integrity teasers plus a compact **path/exit journal**. Partial-site cases name local / DNS / active path / destination; tunnel+bufferbloat can share one combined line.
4. Switch to **Advanced** for full diagnosis, upstream proof, trends, and benchmarks. On **Network** Advanced: Link / Path / Integrity / Live watch / Throughput pills; Path opens one **start here** panel with the rest quiet.
5. Use **DNS** / **Connect** only when you want a reversible change. No controllable proxy API → Connect stays diagnosis-only (no dead Switch). Captive / tunnel honesty steer away from DNS-first / “speed up Tor.” zh-Hans labels remaining English probe narratives.

Community tryouts: prefer [COMMUNITY.md](./COMMUNITY.md). Report problems via [GitHub Issues](https://github.com/Dendro-X0/KnotTrace/issues).

**Charter:** Path Truth utility share patch **v1.11.2** — [product-plan-share-patch-1-11-2-2026-12.md](./product-plan-share-patch-1-11-2-2026-12.md). Prior live watch **v1.11.1** — [product-plan-share-patch-1-11-1-2026-12.md](./product-plan-share-patch-1-11-1-2026-12.md).

## Local data

Windows: `%LOCALAPPDATA%/KnotTrace/` (legacy `NetworkCompanion/` is still read if present)

| File | Contents |
|------|----------|
| `history.db` | Health check history (includes slowdown shape and upstream claim fields when available) |
| `dns_backup.json` | DNS Assist backup |
| `local_caps_backup.json` | Windows local-caps repair backup |
| `mtu_assist_backup.json` | MTU assist previous interface MTU |
| `connect_config.json` | Proxy API settings |
| `protect_settings.json` | Protect policies |
| `dns_integrity_settings.json` | Integrity verification domains |
| `process_egress_settings.json` | Opt-in process↔egress correlation |
| `ai_explain_settings.json` / `ai_explain_api_key.txt` | Cloud AI explain (opt-in; key file separate) |
| `benchmark_snapshots.json` | Benchmark snapshots (max 20) |
| `throughput_settings.json` | Throughput sample sizes |
| `auto_protect_log.jsonl` | Recent automatic DNS/proxy actions |
| `config_watch_state.json` / `config_watch_events.jsonl` | Hosts file + system proxy change snapshots (Band C1) |
| `autoruns_settings.json` | Opt-in startup network-agent scan (Band C4) |
| `suspicious_activity_settings.json` | Opt-in script-host / mining-like indicators |

## Docs index

- [development.md](./development.md) — dev setup and verification commands
- [release.md](./release.md) — installer build and pre-push checklist
- [architecture.md](./architecture.md) — repo layout and module boundaries
- [platform-support.md](./platform-support.md) — what works on each OS
- [slowdown-factors.md](./slowdown-factors.md) — cross-platform slowdown research
- [slow-speed-triage.md](./slow-speed-triage.md) — symptom-to-signal triage matrix
- [product-plan-path-truth-2026-10.md](./product-plan-path-truth-2026-10.md) — Path Truth charter (**complete** at v1.8.1)
- [product-plan-cross-platform-capability-2026-10.md](./product-plan-cross-platform-capability-2026-10.md) — cross-platform expansion (**complete** in v1.9.0)
- [product-plan-community-readiness-2026-11.md](./product-plan-community-readiness-2026-11.md) — community readiness (**complete** @ v1.9.1; P2b parked)
- [product-plan-paste-release-trust-2026-11.md](./product-plan-paste-release-trust-2026-11.md) — paste safety + updater honesty (prior)
- [product-plan-multi-os-updater-2026-11.md](./product-plan-multi-os-updater-2026-11.md) — multi-OS `latest.json` merge (**complete**)
- [product-plan-release-ops-polish-2026-11.md](./product-plan-release-ops-polish-2026-11.md) — LF shells + offline updater fixtures (**complete**)
- [product-plan-share-patch-1-9-2-2026-11.md](./product-plan-share-patch-1-9-2-2026-11.md) — share patch **v1.9.2**
- [product-plan-suspicious-activity-indicators-2026-11.md](./product-plan-suspicious-activity-indicators-2026-11.md) — surveillance/mining **indicators** (**complete** @ v1.9.3; not AV)
- [product-plan-share-patch-1-9-3-2026-11.md](./product-plan-share-patch-1-9-3-2026-11.md) — share patch **v1.9.3**
- [product-plan-ui-density-modes-2026-11.md](./product-plan-ui-density-modes-2026-11.md) — Quick vs Advanced UI (**complete**)
- [product-plan-script-risk-scan-2026-11.md](./product-plan-script-risk-scan-2026-11.md) — bounded script-risk scan (**complete**; not AV)
- [product-plan-share-patch-1-10-0-2026-11.md](./product-plan-share-patch-1-10-0-2026-11.md) — share release **v1.10.0**
- [product-plan-share-patch-1-10-1-2026-11.md](./product-plan-share-patch-1-10-1-2026-11.md) — share patch **v1.10.1**
- [product-plan-share-1-11-0-2026-11.md](./product-plan-share-1-11-0-2026-11.md) — share release **v1.11.0** (hub UI)
- [product-plan-share-patch-1-11-1-2026-12.md](./product-plan-share-patch-1-11-1-2026-12.md) — share patch **v1.11.1** (live watch)
- [product-plan-share-patch-1-11-2-2026-12.md](./product-plan-share-patch-1-11-2-2026-12.md) — share patch **v1.11.2** (utility eval E1–E3)
- [product-plan-next-eval-loop-2026-12.md](./product-plan-next-eval-loop-2026-12.md) — Path Truth utility lens (E0–E3)
- [product-plan-share-patch-1-10-2-2026-11.md](./product-plan-share-patch-1-10-2-2026-11.md) — share patch **v1.10.2**
- [product-plan-desktop-trust-path-truth-2026-11.md](./product-plan-desktop-trust-path-truth-2026-11.md) — desktop trust (A) + Path Truth sharpen (B) — **complete @ v1.10.1**
- [product-plan-path-exit-clarity-2026-11.md](./product-plan-path-exit-clarity-2026-11.md) — path/exit clarity (**complete @ v1.10.2**)
- [frontend-spec-site-geo-quick-playbook-2026-11.md](./frontend-spec-site-geo-quick-playbook-2026-11.md) — site/geo Quick playbook (P1)
- [frontend-spec-path-exit-journal-2026-11.md](./frontend-spec-path-exit-journal-2026-11.md) — path/exit journal (P2)
- [frontend-spec-tunnel-bufferbloat-overlap-2026-11.md](./frontend-spec-tunnel-bufferbloat-overlap-2026-11.md) — tunnel ∩ bufferbloat (P3)
- [frontend-spec-connect-unsupported-honesty-2026-11.md](./frontend-spec-connect-unsupported-honesty-2026-11.md) — Connect unsupported (U1)
- [frontend-spec-path-evidence-focus-2026-11.md](./frontend-spec-path-evidence-focus-2026-11.md) — Path evidence focus (U2)
- [frontend-spec-tryout-one-liner-2026-11.md](./frontend-spec-tryout-one-liner-2026-11.md) — tryout one-liner (U3)
- [frontend-spec-probe-language-honesty-2026-11.md](./frontend-spec-probe-language-honesty-2026-11.md) — probe-language honesty (L1)
- [frontend-spec-empty-failure-ctas-2026-11.md](./frontend-spec-empty-failure-ctas-2026-11.md) — empty/failure one-CTA map (A1)
- [frontend-spec-network-advanced-nav-2026-11.md](./frontend-spec-network-advanced-nav-2026-11.md) — Advanced Network section nav (A2)
- [product-plan-live-latency-watch-2026-12.md](./product-plan-live-latency-watch-2026-12.md) — live latency watch (Advanced Network)
- [frontend-spec-live-latency-watch-2026-12.md](./frontend-spec-live-latency-watch-2026-12.md) — live watch UI
- [../specs/backend/live-latency-watch-design.md](../specs/backend/live-latency-watch-design.md) — live watch tick API
- [frontend-spec-next-step-ranking-2026-11.md](./frontend-spec-next-step-ranking-2026-11.md) — next-step ranking (B1)
- [../specs/backend/next-step-ranking-design.md](../specs/backend/next-step-ranking-design.md) — B1 ranking contract
- [frontend-spec-captive-bufferbloat-quick-2026-11.md](./frontend-spec-captive-bufferbloat-quick-2026-11.md) — captive + bufferbloat Quick (B2)
- [../specs/backend/captive-bufferbloat-quick-design.md](../specs/backend/captive-bufferbloat-quick-design.md) — B2 Quick surfacing contract
- [frontend-spec-settings-chrome-a3-2026-11.md](./frontend-spec-settings-chrome-a3-2026-11.md) — Settings/chrome consistency (A3)
- [frontend-spec-tunnel-tor-quick-2026-11.md](./frontend-spec-tunnel-tor-quick-2026-11.md) — tunnel/Tor Quick honesty (B3)
- [../specs/backend/tunnel-tor-quick-honesty-design.md](../specs/backend/tunnel-tor-quick-honesty-design.md) — B3 honesty contract
- [frontend-spec-ui-density-modes.md](./frontend-spec-ui-density-modes.md) — Quick/Advanced panel map
- [frontend-spec-settings-page-2026-11.md](./frontend-spec-settings-page-2026-11.md) — Settings page
- [frontend-spec-i18n-2026-11.md](./frontend-spec-i18n-2026-11.md) — locale JSON + toggle
- [frontend-spec-atmosphere-bento-2026-11.md](./frontend-spec-atmosphere-bento-2026-11.md) — Overview atmosphere / bento
- [frontend-spec-consumer-calm-protect-2026-11.md](./frontend-spec-consumer-calm-protect-2026-11.md) — Protect calm trust hero
- [frontend-spec-script-risk-scan.md](./frontend-spec-script-risk-scan.md) — Script risk UI
- [l3-device-proof.md](./l3-device-proof.md) — P2a CI headless / P2b physical CompanionShell checklist
- [product-plan-share-ops-2026-11.md](./product-plan-share-ops-2026-11.md) — share-loop ops (**complete**)
- [product-plan-tryout-clarity-2026-11.md](./product-plan-tryout-clarity-2026-11.md) — tryout clarity + release asset verify (**complete**)
- [frontend-spec-mobile-companion.md](./frontend-spec-mobile-companion.md) — mobile companion UI (B1 designed; B2 implement)
- [../specs/backend/mobile-companion-design.md](../specs/backend/mobile-companion-design.md) — mobile companion backend (B1)
- [../specs/backend/hosts-proxy-timeline-design.md](../specs/backend/hosts-proxy-timeline-design.md) — hosts/proxy config watch (C1)
- [../specs/backend/path-break-classifier-design.md](../specs/backend/path-break-classifier-design.md) — Path Truth Band 1
- [../specs/backend/diagnostic-bundle-design.md](../specs/backend/diagnostic-bundle-design.md) — Path Truth Band 2
- [../specs/backend/integrity-board-design.md](../specs/backend/integrity-board-design.md) — Path Truth Band 3
- [../specs/backend/process-egress-design.md](../specs/backend/process-egress-design.md) — Path Truth Band 3E
- [../specs/backend/ai-explain-design.md](../specs/backend/ai-explain-design.md) — Path Truth Band 4 (4A–4C)
- [../specs/backend/egress-timeline-design.md](../specs/backend/egress-timeline-design.md) — Path Truth Band 5
- [../specs/backend/cli-check-design.md](../specs/backend/cli-check-design.md) — headless `check --json`
- [future-plan-security-integrity-2026-10.md](./future-plan-security-integrity-2026-10.md) — historical sketch (absorbed)
- [../specs/backend/local-first-improvement-roadmap.md](../specs/backend/local-first-improvement-roadmap.md) — L1–L6 local-first bands
- [../specs/backend/](../specs/backend/) — design specs
- [github-ci.md](./github-ci.md) — GitHub Actions CI and release publishing

## Principles

- Observe-first; assists are reversible and manual by default
- Local stack first (DNS, link, Windows caps, MTU); honest Tor/VPN copy; prove upstream pool blame
- Diagnosis ranks symptom shape and confidence; upstream pool proof does not auto-fix nodes
- No background throughput tests; on-demand samples only
- DNS integrity detects mismatches; it does not auto-change DNS unless Protect auto-apply is enabled
- Does not bypass corporate policy or claim guaranteed speed improvements
