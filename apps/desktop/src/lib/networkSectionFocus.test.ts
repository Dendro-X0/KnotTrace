import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isNetworkSectionId } from "./networkSectionFocus.ts";

describe("isNetworkSectionId", () => {
  it("accepts live watch, stability, and throughput", () => {
    assert.equal(isNetworkSectionId("network-live"), true);
    assert.equal(isNetworkSectionId("network-stability"), true);
    assert.equal(isNetworkSectionId("network-throughput"), true);
  });

  it("rejects unknown ids", () => {
    assert.equal(isNetworkSectionId("network-foo"), false);
    assert.equal(isNetworkSectionId(null), false);
  });
});
