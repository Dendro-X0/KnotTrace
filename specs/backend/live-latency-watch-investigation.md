# Live latency watch — investigation

Product: [product-plan-live-latency-watch-2026-12.md](../../docs/product-plan-live-latency-watch-2026-12.md)

## Existing surfaces

| Surface | Behavior | Gap |
|---------|----------|-----|
| Health check `run_quick_probe` | 3-attempt gateway/internet/DNS once per check | No live stream |
| Background monitor | Full/fast checks on interval | Heavy; not a latency sparkline |
| Stability probes | Idle vs loaded TCP to internet | One-shot bufferbloat, not continuous |
| Throughput | Manual download/upload sample | Bandwidth, not RTT watch |
| Trends | History of past checks | Sparse; not live |

## NBping lesson (adopt / reject)

| Adopt | Reject |
|-------|--------|
| Sliding RTT window + timeout sentinel | Whole TUI / ICMP wrapper |
| Explicit Start/Stop UX | Unlimited multi-host ping farm |
| Clear view of last N samples | Speed / boost framing |

## Decision

Add a **manual live tick** API that samples three fixed Path Truth targets with **1 TCP/DNS attempt each**, driven by the UI on a ~2s timer while running, with auto-stop.

## Risks

- Firewall may block gateway:80/53 → tick returns null gateway (honest)  
- Proxy paths: internet sample may fail direct TCP; tick notes “direct TCP” and leaves full check for proxy-aware path  
- CPU: 1 attempt × 3 targets × 2s is light vs full health check  
