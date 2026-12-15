export const LIVE_WATCH_MAX_SAMPLES = 60;
export const LIVE_WATCH_INTERVAL_MS = 2000;

export interface LiveLatencyTick {
  at: string;
  gateway_ms: number | null;
  internet_ms: number | null;
  dns_ms: number | null;
  duration_ms: number;
  notes: string[];
}

export function retainLiveWatchSamples<T>(
  samples: T[],
  max: number = LIVE_WATCH_MAX_SAMPLES,
): T[] {
  if (max <= 0) return [];
  if (samples.length <= max) return samples;
  return samples.slice(samples.length - max);
}

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1]! + sorted[mid]!) / 2;
  }
  return sorted[mid]!;
}

/** Soft Path Truth tips — not a health grade. Keys for i18n. */
export type LiveWatchTipKey =
  | "gatewaySpike"
  | "internetHigh"
  | "dnsSlow"
  | "steady";

export function liveWatchSoftTipKeys(samples: LiveLatencyTick[]): LiveWatchTipKey[] {
  if (samples.length === 0) return [];

  const recent = samples.length > 8 ? samples.slice(samples.length - 8) : samples;
  const gateway = recent.map((s) => s.gateway_ms).filter((v): v is number => v != null);
  const internet = recent.map((s) => s.internet_ms).filter((v): v is number => v != null);
  const dns = recent.map((s) => s.dns_ms).filter((v): v is number => v != null);

  const tips: LiveWatchTipKey[] = [];

  if (gateway.length > 0) {
    const gMax = Math.max(...gateway);
    const gMin = Math.min(...gateway);
    if (gMax - gMin >= 40 || gMax >= 80) {
      tips.push("gatewaySpike");
    }
  }

  const iMed = median(internet);
  const gMed = median(gateway);
  if (iMed != null && gMed != null && iMed >= 120 && gMed < 40) {
    tips.push("internetHigh");
  }

  const dMed = median(dns);
  if (dMed != null && dMed >= 80) {
    tips.push("dnsSlow");
  }

  if (tips.length === 0 && samples.length >= 5) {
    tips.push("steady");
  }

  return tips.slice(0, 2);
}

export function formatMs(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return "—";
  return `${Math.round(value)} ms`;
}
