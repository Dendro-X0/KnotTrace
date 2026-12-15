import {
  liveWatchSoftTipKeys,
  type LiveLatencyTick,
  type LiveWatchTipKey,
} from "./liveLatencyWatch.ts";

export const LIVE_WATCH_BRIDGE_STORAGE_KEY = "knottrace-live-watch-bridge-tip";

export interface LiveWatchBridgePayload {
  tip: LiveWatchTipKey;
  sampleCount: number;
  at: string;
}

/** Overview prefers actionable tips — skip calm “steady” noise. */
export function liveWatchOverviewTipKey(
  samples: LiveLatencyTick[],
): LiveWatchTipKey | null {
  const tips = liveWatchSoftTipKeys(samples).filter((key) => key !== "steady");
  return tips[0] ?? null;
}

export function buildLiveWatchBridgePayload(
  samples: LiveLatencyTick[],
  at: string = new Date().toISOString(),
): LiveWatchBridgePayload | null {
  const tip = liveWatchOverviewTipKey(samples);
  if (!tip || samples.length === 0) return null;
  return { tip, sampleCount: samples.length, at };
}

export function serializeLiveWatchBridge(payload: LiveWatchBridgePayload): string {
  return JSON.stringify(payload);
}

export function parseLiveWatchBridge(
  raw: string | null | undefined,
): LiveWatchBridgePayload | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<LiveWatchBridgePayload>;
    if (
      parsed.tip !== "gatewaySpike" &&
      parsed.tip !== "internetHigh" &&
      parsed.tip !== "dnsSlow"
    ) {
      return null;
    }
    if (typeof parsed.sampleCount !== "number" || parsed.sampleCount < 1) {
      return null;
    }
    if (typeof parsed.at !== "string" || !parsed.at) {
      return null;
    }
    return {
      tip: parsed.tip,
      sampleCount: parsed.sampleCount,
      at: parsed.at,
    };
  } catch {
    return null;
  }
}

export function shouldShowLiveWatchBridge(
  payload: LiveWatchBridgePayload | null | undefined,
): boolean {
  return payload != null && payload.tip !== "steady";
}

export function readLiveWatchBridge(): LiveWatchBridgePayload | null {
  try {
    return parseLiveWatchBridge(sessionStorage.getItem(LIVE_WATCH_BRIDGE_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function publishLiveWatchBridge(samples: LiveLatencyTick[]): LiveWatchBridgePayload | null {
  const payload = buildLiveWatchBridgePayload(samples);
  if (!payload) {
    clearLiveWatchBridge();
    return null;
  }
  try {
    sessionStorage.setItem(LIVE_WATCH_BRIDGE_STORAGE_KEY, serializeLiveWatchBridge(payload));
  } catch {
    // sessionStorage may be unavailable
  }
  return payload;
}

export function clearLiveWatchBridge(): void {
  try {
    sessionStorage.removeItem(LIVE_WATCH_BRIDGE_STORAGE_KEY);
  } catch {
    // ignore
  }
}
