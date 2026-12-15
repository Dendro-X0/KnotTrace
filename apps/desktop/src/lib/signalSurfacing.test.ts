import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  bufferbloatGuidanceKey,
  linkIssueGuidanceKey,
  primaryLinkGuidanceKey,
} from "./signalSurfacing.ts";

describe("bufferbloatGuidanceKey", () => {
  it("maps promoted grades and ignores none", () => {
    assert.equal(bufferbloatGuidanceKey("severe"), "severe");
    assert.equal(bufferbloatGuidanceKey("moderate"), "moderate");
    assert.equal(bufferbloatGuidanceKey("mild"), "mild");
    assert.equal(bufferbloatGuidanceKey("none"), null);
    assert.equal(bufferbloatGuidanceKey(undefined), null);
  });
});

describe("linkIssueGuidanceKey", () => {
  it("skips generic wifi_active", () => {
    assert.equal(linkIssueGuidanceKey("wifi_active"), null);
    assert.equal(linkIssueGuidanceKey("wifi_weak_signal"), "wifiWeak");
  });
});

describe("primaryLinkGuidanceKey", () => {
  it("prefers capped ethernet over wifi noise", () => {
    assert.equal(
      primaryLinkGuidanceKey(["wifi_high_noise", "ethernet_capped"]),
      "ethernetCapped",
    );
  });

  it("returns null when only wifi_active", () => {
    assert.equal(primaryLinkGuidanceKey(["wifi_active"]), null);
  });
});
