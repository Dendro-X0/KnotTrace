import { Cable } from "lucide-react";

import { EmptyState } from "@/components/EmptyState";
import { FactList } from "@/components/shared";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "@/hooks/useLocale";
import { linkIssueGuidanceKey } from "@/lib/signalSurfacing";
import type { LinkFactsReport } from "@/types";
import { formatTag } from "@/types";

interface LinkFactsPanelProps {
  loading?: boolean;
  report?: LinkFactsReport | null;
}

function issueVariant(severity: string) {
  if (severity === "critical") return "poor" as const;
  if (severity === "warning") return "caution" as const;
  return "info" as const;
}

function formatSpeed(report: LinkFactsReport) {
  const active = report.active;
  if (!active) return "Unknown";
  if (active.speed_mbps != null) return `${active.speed_mbps} Mbps`;
  if (active.raw_speed) return active.raw_speed;
  return "Unknown";
}

export function LinkFactsPanel({ loading, report }: LinkFactsPanelProps) {
  const { t } = useLocale();

  if (loading) {
    return <Skeleton className="h-56 rounded-lg" />;
  }

  if (!report) {
    return (
      <EmptyState
        icon={Cable}
        title={t("network.link.emptyTitle")}
        description={t("network.link.emptyDescription")}
      />
    );
  }

  const active = report.active;
  const label =
    active?.friendly_name ?? active?.name ?? report.adapters[0]?.name ?? "Unknown";

  return (
    <Card className="min-h-0 h-full border-border/50">
      <CardHeader className="pb-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <Cable className="text-muted-foreground size-3.5" aria-hidden />
          <CardTitle className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {t("network.link.title")}
          </CardTitle>
          {active?.kind && (
            <Badge variant="info" className="normal-case">
              {formatTag(active.kind)}
            </Badge>
          )}
          {active?.duplex && (
            <Badge variant="info" className="normal-case">
              {formatTag(active.duplex)}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="min-h-0">
        <ScrollArea className="max-h-[28rem]">
          <div className="space-y-3 text-xs">
            <p className="text-sm font-medium">{report.summary}</p>
            <FactList
              rows={[
                { label: "Active adapter", value: label },
                { label: "Negotiated speed", value: formatSpeed(report) },
                {
                  label: "Media",
                  value: active?.media ?? "Not reported",
                },
                ...(active?.kind === "wifi"
                  ? [
                      {
                        label: "SSID",
                        value: active.wifi_ssid ?? "Not reported",
                      },
                      {
                        label: "Signal",
                        value:
                          active.wifi_signal_percent != null
                            ? `${active.wifi_signal_percent}%`
                            : active.wifi_signal_dbm != null
                              ? `${active.wifi_signal_dbm} dBm`
                              : "Not reported",
                      },
                      {
                        label: "Channel / band",
                        value: [
                          active.wifi_channel != null ? `ch ${active.wifi_channel}` : null,
                          active.wifi_band ? formatTag(active.wifi_band) : null,
                        ]
                          .filter(Boolean)
                          .join(" · ") || "Not reported",
                      },
                      {
                        label: "Radio",
                        value: active.wifi_radio ?? "Not reported",
                      },
                      {
                        label: "Noise",
                        value:
                          active.wifi_noise_dbm != null
                            ? `${active.wifi_noise_dbm} dBm`
                            : "Not reported",
                      },
                      {
                        label: "TX retries",
                        value:
                          active.wifi_tx_retries != null
                            ? String(active.wifi_tx_retries)
                            : "Not reported",
                      },
                    ]
                  : []),
                { label: "Source", value: report.source },
              ]}
            />
            {report.issues.length > 0 && (
              <div className="space-y-2">
                {report.issues.map((issue) => {
                  const guidance = linkIssueGuidanceKey(issue.kind);
                  return (
                    <div
                      key={`${issue.kind}-${issue.title}`}
                      className="rounded-lg border border-border/70 bg-muted/20 p-3"
                    >
                      <div className="mb-1 flex flex-wrap items-center gap-1">
                        <Badge variant={issueVariant(issue.severity)}>
                          {formatTag(issue.severity)}
                        </Badge>
                        <span className="text-sm font-medium">{issue.title}</span>
                      </div>
                      <p className="text-muted-foreground">{issue.message}</p>
                      {guidance ? (
                        <p className="text-foreground/85 mt-1.5 text-[0.7rem] font-medium leading-snug">
                          {t(`network.link.guidance.${guidance}`)}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
