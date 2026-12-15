import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  liveWatchSoftTipKeys,
  retainLiveWatchSamples,
  type LiveLatencyTick,
} from "./liveLatencyWatch.ts";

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

describe("retainLiveWatchSamples", () => {
  it("keeps the newest window", () => {
    assert.deepEqual(retainLiveWatchSamples([1, 2, 3, 4, 5], 3), [3, 4, 5]);
    assert.deepEqual(retainLiveWatchSamples([1, 2], 5), [1, 2]);
  });
});

describe("liveWatchSoftTipKeys", () => {
  it("returns empty without samples", () => {
    assert.deepEqual(liveWatchSoftTipKeys([]), []);
  });

  it("flags gateway spikes", () => {
    const samples = Array.from({ length: 6 }, (_, i) =>
      tick({ gateway_ms: i === 5 ? 120 : 12 }),
    );
    assert.ok(liveWatchSoftTipKeys(samples).includes("gatewaySpike"));
  });

  it("flags high internet vs calm gateway", () => {
    const samples = Array.from({ length: 6 }, () =>
      tick({ gateway_ms: 15, internet_ms: 180 }),
    );
    assert.ok(liveWatchSoftTipKeys(samples).includes("internetHigh"));
  });
});
