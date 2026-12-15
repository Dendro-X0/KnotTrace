import type { LinkIssueKind } from "@/types";

/** Bufferbloat grades that warrant an SQM/QoS guidance line on Network. */
export type BufferbloatGuidanceKey = "mild" | "moderate" | "severe";

export type LinkGuidanceKey =
  | "ethernetCapped"
  | "halfDuplex"
  | "preferEthernet"
  | "wifiWeak"
  | "wifiNoise"
  | "wifiRetries";

export function bufferbloatGuidanceKey(
  grade: string | null | undefined,
): BufferbloatGuidanceKey | null {
  if (grade === "mild" || grade === "moderate" || grade === "severe") {
    return grade;
  }
  return null;
}

/** Prefer actionable link issues; skip generic wifi_active noise. */
export function linkIssueGuidanceKey(kind: LinkIssueKind): LinkGuidanceKey | null {
  switch (kind) {
    case "ethernet_capped":
      return "ethernetCapped";
    case "half_duplex":
      return "halfDuplex";
    case "prefer_ethernet":
      return "preferEthernet";
    case "wifi_weak_signal":
      return "wifiWeak";
    case "wifi_high_noise":
      return "wifiNoise";
    case "wifi_elevated_retries":
      return "wifiRetries";
    case "wifi_active":
      return null;
    default:
      return null;
  }
}

export function primaryLinkGuidanceKey(
  kinds: LinkIssueKind[],
): LinkGuidanceKey | null {
  const order: LinkIssueKind[] = [
    "ethernet_capped",
    "half_duplex",
    "prefer_ethernet",
    "wifi_weak_signal",
    "wifi_high_noise",
    "wifi_elevated_retries",
  ];
  for (const kind of order) {
    if (kinds.includes(kind)) {
      return linkIssueGuidanceKey(kind);
    }
  }
  return null;
}
