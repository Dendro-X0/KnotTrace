import { Activity, Gauge } from "lucide-react";

import { EnglishProbeNote } from "@/components/EnglishProbeNote";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/hooks/useLocale";
import { bufferbloatGuidanceKey } from "@/lib/signalSurfacing";
import type { StabilityProbeResult } from "@/types";

interface StabilityProbesPanelProps {
  stability?: StabilityProbeResult | null;
}

function bufferbloatVariant(grade?: string) {
  if (grade === "severe" || grade === "moderate") return "caution" as const;
  if (grade === "mild") return "info" as const;
  return "active" as const;
}

export function StabilityProbesPanel({ stability }: StabilityProbesPanelProps) {
  const { t } = useLocale();
  const guidance = bufferbloatGuidanceKey(stability?.bufferbloat?.grade);

  if (!stability) {
    return (
      <Card className="border-border/70 bg-muted/10 xl:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{t("network.stability.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">{t("network.stability.empty")}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/70 bg-muted/10 xl:col-span-2">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">{t("network.stability.title")}</CardTitle>
          <div className="flex flex-wrap items-center gap-1">
            <EnglishProbeNote />
            <Badge variant="muted">{stability.duration_ms} ms</Badge>
          </div>
        </div>
        <p className="text-muted-foreground text-xs">{t("network.stability.description")}</p>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-border/70 bg-background/40 p-3">
          <div className="mb-2 flex items-center gap-2">
            <Activity className="text-muted-foreground size-4" />
            <span className="text-sm font-medium">{t("network.stability.bufferbloat")}</span>
            {stability.bufferbloat && (
              <Badge variant={bufferbloatVariant(stability.bufferbloat.grade)}>
                {stability.bufferbloat.grade}
              </Badge>
            )}
          </div>
          {stability.bufferbloat ? (
            <div className="text-muted-foreground space-y-1.5 text-xs">
              <p>{stability.bufferbloat.summary}</p>
              <p>
                Idle {stability.bufferbloat.idle_latency_ms.toFixed(0)} ms → loaded{" "}
                {stability.bufferbloat.loaded_latency_ms.toFixed(0)} ms (+
                {stability.bufferbloat.latency_delta_ms.toFixed(0)} ms)
              </p>
              {guidance ? (
                <p className="text-foreground/85 border-border/50 border-t pt-1.5 font-medium">
                  {t(`network.stability.guidance.${guidance}`)}
                </p>
              ) : null}
            </div>
          ) : (
            <p className="text-muted-foreground text-xs">{t("network.stability.unavailable")}</p>
          )}
        </div>

        <div className="rounded-lg border border-border/70 bg-background/40 p-3">
          <div className="mb-2 flex items-center gap-2">
            <Gauge className="text-muted-foreground size-4" />
            <span className="text-sm font-medium">{t("network.stability.pathMtu")}</span>
            {stability.mtu?.fragmentation_risk && (
              <Badge variant="caution">{t("network.stability.risk")}</Badge>
            )}
          </div>
          {stability.mtu ? (
            <div className="text-muted-foreground space-y-1 text-xs">
              <p>{stability.mtu.summary}</p>
              {stability.mtu.estimated_path_mtu != null && (
                <p>
                  Est. MTU {stability.mtu.estimated_path_mtu}
                  {stability.mtu.recommended_tcp_mss != null &&
                    ` · MSS ~${stability.mtu.recommended_tcp_mss}`}
                </p>
              )}
              {stability.mtu.fragmentation_risk ? (
                <p className="text-foreground/85 border-border/50 border-t pt-1.5 font-medium">
                  {t("network.stability.guidance.mtuRisk")}
                </p>
              ) : null}
            </div>
          ) : (
            <p className="text-muted-foreground text-xs">{t("network.stability.unavailable")}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
