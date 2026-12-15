# Product plan — Share patch v1.11.1

**Date (UTC):** 2026-12-15  
**Status:** **Releasing** (community-gate green)  
**Repo:** KnotTrace (`network`) only  
**Depends on:** [product-plan-live-latency-watch-2026-12.md](./product-plan-live-latency-watch-2026-12.md)

```text
GOAL:     Ship Live latency watch + tryout DX + search discoverability as v1.11.1.
POSTURE:  Manual TCP/DNS samples · Advanced Network · not ICMP / not speed boost
DONE:     Live watch · S1–S3 · community-gate
NEXT:     Commit/tag/push · verify-release-assets after CI
```

_Gate note: community-gate green 2026-12-15 (R1 + R4 + H3 + O3)._

| Order | Band | Status |
|------:|------|--------|
| 1 | **S1** CHANGELOG + version + docs stamp | **Done** |
| 2 | **S2** `apps/desktop/README.md` cd-from-root | **Done** |
| 3 | **S3** GlobalSearch → Network Live watch (Advanced) | **Done** |
| 4 | **S4** `community-gate` · commit/tag/push | In progress |
| 5 | **S5** `verify-release-assets.sh v1.11.1` | After CI Release |

### Ships in this release

- Live latency watch (Advanced Network Start/Stop · sparkline · soft tips)
- Desktop README tryout path (`cd apps/desktop`)
- Global search jump to Live watch (switches Advanced + scrolls)

_Last updated: 2026-12-15T02:20:00Z_
