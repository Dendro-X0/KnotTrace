import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { relatedEvidenceLinks } from "./relatedEvidenceLinks.ts";

describe("relatedEvidenceLinks", () => {
  it("suggests stability for severe bufferbloat", () => {
    const links = relatedEvidenceLinks({
      pathFocusId: "path_break",
      bufferbloatGrade: "severe",
    });
    assert.equal(links.length, 1);
    assert.equal(links[0]?.section, "network-stability");
  });

  it("suggests link for weak wifi and integrity when elevated", () => {
    const links = relatedEvidenceLinks({
      pathFocusId: "tunnel_compare",
      linkIssueKinds: ["wifi_weak_signal"],
      integrityLevel: "elevated",
    });
    assert.equal(links.length, 2);
    assert.deepEqual(
      links.map((l) => l.section),
      ["network-link", "network-integrity"],
    );
  });

  it("caps at two and skips mild bufferbloat alone", () => {
    const mild = relatedEvidenceLinks({
      pathFocusId: "path_break",
      bufferbloatGrade: "mild",
    });
    assert.equal(mild.length, 0);

    const many = relatedEvidenceLinks({
      pathFocusId: "path_break",
      bufferbloatGrade: "severe",
      linkIssueKinds: ["prefer_ethernet"],
      integrityLevel: "caution",
    });
    assert.equal(many.length, 2);
  });
});
