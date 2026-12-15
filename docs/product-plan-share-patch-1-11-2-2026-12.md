# Product plan — Share patch v1.11.2

**Date (UTC):** 2026-12-15  
**Status:** **Releasing** (community-gate green)  
**Repo:** KnotTrace (`network`) only  
**Depends on:** [product-plan-next-eval-loop-2026-12.md](./product-plan-next-eval-loop-2026-12.md) E1–E3

```text
GOAL:     Tag v1.11.2 so Path Truth utility eval bands E1–E3 ship to installers.
POSTURE:  Synthesis over new probes · no chart farm · not AV
DONE:     E1–E3 · community-gate
NEXT:     Commit/tag/push · verify-release-assets after CI
```

_Gate note: community-gate green 2026-12-15 (R1 + R4 + H3 + O3)._

| Order | Band | Status |
|------:|------|--------|
| 1 | Version + CHANGELOG + docs stamp | **Done** |
| 2 | `bash scripts/community-gate.sh` | **Done** |
| 3 | Commit `Release v1.11.2` · tag · push | In progress |
| 4 | `verify-release-assets.sh v1.11.2` | After CI Release |

### Ships in this release

- Overview soft tip after live latency watch (E1)
- Bufferbloat / SQM / Wi‑Fi guidance polish on Stability + Link (E2)
- GlobalSearch jumps + Path start-here “Also check” related links (E3)

_Last updated: 2026-12-15T05:55:00Z_
