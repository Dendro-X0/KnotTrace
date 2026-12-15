# Product plan — Next eval loop (post v1.11.1)

**Date (UTC):** 2026-12-15  
**Status:** **Complete** (E0–E3) · **E4** = share patch **v1.11.2**  
**Repo:** KnotTrace (`network`) only  
**Depends on:** [product-plan-share-patch-1-11-1-2026-12.md](./product-plan-share-patch-1-11-1-2026-12.md) · Rust tools eval (session)

```text
GOAL:     Improve KnotTrace by judging new work against Path Truth utility —
          not chart count, client size, or ping-farm depth.
POSTURE:  Observe-first · synthesis over new probes · no AV / auto-rotate / Mbps claims
PARKED:   CompanionShell device L3 · Obscur · ICMP multi-host · client expansion
DONE:     E0–E3 product bands
NEXT:     E4 ship as v1.11.2 — [product-plan-share-patch-1-11-2-2026-12.md](./product-plan-share-patch-1-11-2-2026-12.md)
```

## Evaluation lens (binding)

Ask of every candidate band:

1. Does it improve **where the path breaks** or **what is safe to reverse**?
2. Can the existing Rust stack already supply the signal?
3. Does UI surface it calmly (Quick honesty / Advanced evidence), or only add density?

If (1) is weak → skip. If (2) is yes → prefer surfacing over new modules.

## Candidate bands (ranked)

| Order | Band | Status | Why |
|------:|------|--------|-----|
| 1 | **E0** Release hygiene | **Done** | `verify-release-assets.sh v1.11.1` OK · share plan S5 complete |
| 2 | **E1** Live watch → Overview soft bridge | **Done** | Session tip after Stop/auto-stop (actionable tips only); Open Live watch CTA |
| 3 | **E2** Signal surfacing polish | **Done** | Bufferbloat SQM copy + Stability/Link “what this suggests”; Wi‑Fi quality issue copy |
| 4 | **E3** Evidence discoverability | **Done** | GlobalSearch jumps + Path start-here “Also check” related links |
| 5 | **E4** Share patch v1.11.2 | **Done** | Tagged `v1.11.2` (`cbecddf`) — verify assets after CI |
| — | **Skip** New chart clients, ICMP farms, CompanionShell expand | Parked | Fails lens until device L3 or clear user demand |

## Non-goals

- Expanding the desktop shell for its own sake  
- Competing with NBping / speed-test apps on charts  
- New integrity/AV cleanup actions  

## Proof (when a band lands)

- Unit tests for any tip/ranking change  
- Desktop typecheck  
- community-gate before next tag  

_Last updated: 2026-12-15T05:50:00Z_
