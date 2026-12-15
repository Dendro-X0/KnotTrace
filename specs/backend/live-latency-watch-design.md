# Live latency watch — design

Investigation: [live-latency-watch-investigation.md](./live-latency-watch-investigation.md)

## Core API

```rust
pub struct LatencyWatchTick {
    pub at: String,                 // RFC3339 UTC
    pub gateway_ms: Option<f64>,    // TCP connect to gateway:80 or :53
    pub internet_ms: Option<f64>,   // TCP connect 1.1.1.1:443
    pub dns_ms: Option<f64>,        // first resolver A query (or system)
    pub duration_ms: u64,           // wall for this tick
    pub notes: Vec<String>,         // missing gateway / no DNS / etc.
}

pub fn run_latency_watch_tick(environment: &EnvironmentSnapshot) -> LatencyWatchTick;
```

### Constants

| Name | Value | Why |
|------|-------|-----|
| Attempts per target | `1` | Live feel; full check keeps 3 |
| Internet target | `1.1.1.1:443` | Same as quick probe |
| Gateway ports | `80` then `53` | Same as `probe_gateway` |
| DNS query | `example.com` A | Same as quick probe |

### Honesty

- Labels: **TCP connect sample** / **DNS query sample** — never “ICMP ping”.
- `notes` when gateway unknown or all DNS empty.
- Does not claim path health grade; Overview still owns score.

## Tauri

```text
run_latency_watch_tick() -> LatencyWatchTick
```

Detects environment each tick (gateway may change). No args. No persistence.

## UI driver (desktop)

- Interval: **2000 ms** while `running`
- Retention: **60** samples (~2 min), then **auto-stop**
- Start disabled while a health check/`bootstrapping` is in flight (avoid contention noise)
- Stop always available while running

## Non-goals

- Persist ticks to history DB  
- Background autorun  
- Custom host list  
- ICMP  
