import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { LiveLatencyTick } from "./liveLatencyWatch.ts";
import {
  buildLiveWatchBridgePayload,
  liveWatchOverviewTipKey,
  parseLiveWatchBridge,
  shouldShowLiveWatchBridge,
} from "./liveWatchBridge.ts";

function tick(partial: Partial<LiveLatencyTick>): LiveLatencyTick {
  return {
    at: "t",
    gateway_ms: 10,
    internet_ms: 30,
    dns_ms: 20,
    duration_ms: 40,
    notes: [],
    ...partial,
  };
}

describe("liveWatchOverviewTipKey", () => {
  it("returns null for empty or steady-only windows", () => {
    assert.equal(liveWatchOverviewTipKey([]), null);
    const steady = Array.from({ length: 6 }, () => tick({}));
    assert.equal(liveWatchOverviewTipKey(steady), null);
  });

  it("prefers gateway spike for Overview", () => {
    const samples = Array.from({ length: 6 }, (_, i) =>
      tick({ gateway_ms: i === 5 ? 120 : 12 }),
    );
    assert.equal(liveWatchOverviewTipKey(samples), "gatewaySpike");
  });
});

describe("buildLiveWatchBridgePayload", () => {
  it("builds a payload when actionable", () => {
    const samples = Array.from({ length: 6 }, () =>
      tick({ gateway_ms: 15, internet_ms: 180 }),
    );
    const payload = buildLiveWatchBridgePayload(samples, "2026-12-15T00:00:00Z");
    assert.ok(payload);
    assert.equal(payload!.tip, "internetHigh");
    assert.equal(payload!.sampleCount, 6);
  });
});

describe("parseLiveWatchBridge", () => {
  it("round-trips and rejects junk", () => {
    const ok = parseLiveWatchBridge(
      JSON.stringify({ tip: "dnsSlow", sampleCount: 8, at: "t" }),
    );
    assert.deepEqual(ok, { tip: "dnsSlow", sampleCount: 8, at: "t" });
    assert.equal(parseLiveWatchBridge("nope"), null);
    assert.equal(parseLiveWatchBridge('{"tip":"steady","sampleCount":3,"at":"t"}'), null);
  });
});

describe("shouldShowLiveWatchBridge", () => {
  it("hides null and steady", () => {
    assert.equal(shouldShowLiveWatchBridge(null), false);
    assert.equal(
      shouldShowLiveWatchBridge({ tip: "steady", sampleCount: 5, at: "t" }),
      false,
    );
    assert.equal(
      shouldShowLiveWatchBridge({ tip: "gatewaySpike", sampleCount: 5, at: "t" }),
      true,
    );
  });
});
