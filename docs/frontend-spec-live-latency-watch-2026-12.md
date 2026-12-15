# Frontend — Live latency watch (Advanced Network)

**Date:** 2026-12-14  
**Backend:** [live-latency-watch-design.md](../specs/backend/live-latency-watch-design.md)  
**Page:** Network → Advanced → new section `liveWatch`

## Placement

Insert **after Stability**, **before Throughput** in `ADVANCED_SECTIONS`.

| Key | Title | Description |
|-----|-------|-------------|
| `liveWatch` | Live latency watch | Manual TCP/DNS samples for gateway, internet, and DNS |

## Panel contract — `LiveLatencyWatchPanel`

### Controls

- Primary **Start watch** / **Stop** (same Button patterns as Throughput)
- Subtle note: auto-stops after 60 samples (~2 min)
- While running: small “Watching…” status with last tick age

### Display

- Three metric rows: Gateway · Internet · DNS — last ms or `—`
- One compact multi-series sparkline (SVG polylines) for last ≤60 samples
  - Failed samples = gap (skip point) or floor sentinel rendered as break
- Empty state: start CTA + one-line honesty (“TCP connect / DNS query samples, not ICMP ping”)

### Next steps (when stopped with samples)

Reuse `NextStepsPanel` with 1–2 soft tips only, e.g.:

- Spikes on gateway → check local Wi‑Fi / cable; run full Network check
- Internet high but gateway OK → upstream / tunnel; open Connect or Path Truth tips
- DNS high → DNS page / integrity

No “boost” / “fix speed” copy.

### i18n

Keys under `network.liveWatch.*` in `en.json` + `zh-Hans.json`.

### Accessibility

- Start/Stop are real buttons with labels
- Sparkline has `aria-hidden` + text summary of last values
- Respect `prefers-reduced-motion` (no animated pulse on “Watching”)
