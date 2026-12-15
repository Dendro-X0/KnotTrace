# Product plan — Live latency watch (bounded)

**Date (UTC):** 2026-12-14  
**Status:** **Complete** (L1–L5 landed; ship with next share tag)  
**Repo:** KnotTrace (`network`) only  
**Inspiration:** [NBping](https://github.com/hanshuaikang/NBping) live RTT charts — **not** a ping toy or speed claim  
**Depends on:** Path Truth · Advanced Network · existing TCP probe primitives

```text
GOAL:     Advanced Network gains a user-started live latency watch for
          gateway · internet · DNS — sparkline samples, honest next-step copy.
NOT:      Continuous background ICMP ping farm · Mbps claims · Quick-mode clutter
POSTURE:  Observe-first · manual Start/Stop · TCP connect samples · auto-stop cap
```

## Conflict note

NBping is a multi-target ICMP-style TUI. KnotTrace stays **Path Truth**: this band reuses `measure_tcp_latency` / DNS probe style samples already in `network-core`, not a second ping engine.

## Scope

| In | Out |
|----|-----|
| Advanced Network panel only | Quick Overview |
| One tick: gateway + internet + first DNS | Arbitrary host lists / IP ranges |
| Start / Stop + auto-stop after N samples | Always-on background watch |
| Sparkline + last ms values | Prometheus exporter / Ratatui |
| Honest “TCP connect sample” copy | “Ping / speed / boost” language |

## Bands

| Band | Work |
|------|------|
| **L1** | Investigation + design + frontend specs |
| **L2** | `run_latency_watch_tick` + unit tests |
| **L3** | Tauri command + companion hook |
| **L4** | `LiveLatencyWatchPanel` on Network Advanced |
| **L5** | START-HERE / COMMUNITY note stamp |

## Proof

- L1: specs under `docs/` + `specs/backend/`  
- L2: `cargo test -p network-core latency_watch` — 4 passed  
- L3: Tauri `run_latency_watch_tick` + `cargo check -p network-desktop`  
- L4: `LiveLatencyWatchPanel` on Network Advanced (`network-live`)  
- L5: START-HERE / COMMUNITY stamped; desktop `liveLatencyWatch` unit tests + `tsc`  

_Last updated: 2026-12-14T17:12:00Z_
