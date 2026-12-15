import { useState } from "react";
import { Activity } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";
import {
  clearLiveWatchBridge,
  readLiveWatchBridge,
  shouldShowLiveWatchBridge,
  type LiveWatchBridgePayload,
} from "@/lib/liveWatchBridge";
import type { LiveWatchTipKey } from "@/lib/liveLatencyWatch";

interface LiveWatchBridgeTipProps {
  onOpenLiveWatch: () => void;
}

const TIP_I18N: Record<Exclude<LiveWatchTipKey, "steady">, string> = {
  gatewaySpike: "network.liveWatch.tipGateway",
  internetHigh: "network.liveWatch.tipInternet",
  dnsSlow: "network.liveWatch.tipDns",
};

export function LiveWatchBridgeTip({ onOpenLiveWatch }: LiveWatchBridgeTipProps) {
  const { t } = useLocale();
  const [payload, setPayload] = useState<LiveWatchBridgePayload | null>(() =>
    readLiveWatchBridge(),
  );

  if (!shouldShowLiveWatchBridge(payload) || !payload) return null;

  const tipKey = TIP_I18N[payload.tip as Exclude<LiveWatchTipKey, "steady">];
  if (!tipKey) return null;

  return (
    <div className="border-border/40 bg-muted/15 flex flex-col gap-2 rounded-xl border px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
      <div className="flex min-w-0 items-start gap-2">
        <Activity className="text-muted-foreground mt-0.5 size-3.5 shrink-0" aria-hidden />
        <div className="min-w-0 space-y-0.5">
          <p className="text-muted-foreground text-[0.68rem] font-medium tracking-wide uppercase">
            {t("overviewTip.liveWatchLabel")}
          </p>
          <p className="text-foreground/90 text-xs leading-snug sm:text-[0.8rem]">
            {t(tipKey)}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-1.5 self-start sm:self-auto">
        <Button
          size="sm"
          variant="secondary"
          className="h-7 px-2 text-xs"
          onClick={() => {
            onOpenLiveWatch();
          }}
        >
          {t("overviewTip.liveWatchOpen")}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          className="text-muted-foreground h-7 px-2 text-xs"
          onClick={() => {
            clearLiveWatchBridge();
            setPayload(null);
          }}
        >
          {t("overviewTip.dismiss")}
        </Button>
      </div>
    </div>
  );
}
