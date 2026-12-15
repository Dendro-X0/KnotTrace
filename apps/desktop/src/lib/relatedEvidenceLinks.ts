import type { NetworkSectionId } from "./networkSectionFocus.ts";
import type { PathEvidenceFocusId } from "./pathEvidenceFocus.ts";
import { bufferbloatGuidanceKey } from "./signalSurfacing.ts";
import type { LinkIssueKind } from "../types.ts";

export interface RelatedEvidenceLink {
  id: string;
  labelKey: string;
  section: NetworkSectionId;
  pathPanel?: PathEvidenceFocusId;
}

export interface RelatedEvidenceInput {
  /** Current Path start-here panel (avoid duplicating it). */
  pathFocusId: PathEvidenceFocusId;
  bufferbloatGrade?: string | null;
  linkIssueKinds?: LinkIssueKind[] | null;
  integrityLevel?: string | null;
}

const WIFI_KINDS = new Set<LinkIssueKind>([
  "wifi_weak_signal",
  "wifi_high_noise",
  "wifi_elevated_retries",
  "prefer_ethernet",
  "ethernet_capped",
  "half_duplex",
]);

/**
 * Up to two calm “also check” jumps from Path start-here — existing evidence only.
 */
export function relatedEvidenceLinks(input: RelatedEvidenceInput): RelatedEvidenceLink[] {
  const links: RelatedEvidenceLink[] = [];
  const kinds = input.linkIssueKinds ?? [];

  const bloat = bufferbloatGuidanceKey(input.bufferbloatGrade);
  if (bloat === "moderate" || bloat === "severe") {
    links.push({
      id: "stability",
      labelKey: "pathFocus.related.stability",
      section: "network-stability",
    });
  }

  if (kinds.some((kind) => WIFI_KINDS.has(kind))) {
    links.push({
      id: "link",
      labelKey: "pathFocus.related.link",
      section: "network-link",
    });
  }

  const integrity = (input.integrityLevel ?? "").toLowerCase();
  if (integrity === "elevated" || integrity === "caution") {
    links.push({
      id: "integrity",
      labelKey: "pathFocus.related.integrity",
      section: "network-integrity",
    });
  }

  // Deduplicate by section; cap at 2.
  const seen = new Set<string>();
  const unique: RelatedEvidenceLink[] = [];
  for (const link of links) {
    if (seen.has(link.section)) continue;
    seen.add(link.section);
    unique.push(link);
    if (unique.length >= 2) break;
  }
  return unique;
}
