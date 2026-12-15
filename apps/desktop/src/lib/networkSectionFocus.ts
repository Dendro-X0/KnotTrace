/** Advanced Network section ids (match NetworkPage section element ids). */
export type NetworkSectionId =
  | "network-link"
  | "network-path"
  | "network-integrity"
  | "network-live"
  | "network-throughput";

const SECTION_IDS: ReadonlySet<string> = new Set([
  "network-link",
  "network-path",
  "network-integrity",
  "network-live",
  "network-throughput",
]);

export function isNetworkSectionId(value: string | null | undefined): value is NetworkSectionId {
  return typeof value === "string" && SECTION_IDS.has(value);
}
