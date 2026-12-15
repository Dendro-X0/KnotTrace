# Product plan — Evaluate Path Truth utility (next charter sketch)

**Date (UTC):** 2026-12-15  
**Status:** **Sketch** (post v1.11.1)  
**Depends on:** Live watch shipped · Rust tool evaluation (session)

```text
GOAL:     Improve how existing Rust Path Truth signals turn into calm,
          correct next steps — not more probes or a bigger client.
POSTURE:  Observe-first · synthesis over new charts · no ICMP farm
PARKED:   CompanionShell device L3 · AV · auto node rotation
```

## Direction (binding)

Judge the app by: *does this check tell me where the path breaks and what is safe to reverse?*  
Do **not** expand into ping/speed-test product surface.

## Candidate bands (pick 1–2 for v1.11.2 / v1.12.0)

| Band | Outcome | Why |
|------|---------|-----|
| **E1** | Live watch → Overview soft tip once after Stop | Closes Advanced→Quick loop without new charts |
| **E2** | Bufferbloat / SQM copy polish (local-first A3 leftover) | Copy-only; high honesty leverage |
| **E3** | `verify-release-assets` + COMMUNITY stamp for v1.11.1 | Ops hygiene after CI |
| **E4** | Trim / quiet one Advanced Network panel that duplicates Path start-here | Reduce density, not add |

## Explicit non-goals

- Multi-host live ping grids  
- New TrendCharts for live watch  
- CompanionShell expansion before device L3  
- New Rust probe engines without a user-visible Path Truth gap  

## Suggested order

1. **E3** when Release assets appear  
2. **E1** or **E2** as the next product slice  
3. Re-evaluate after one share cycle of feedback  

_Last updated: 2026-12-15T02:30:00Z_
