import { invoke } from "@tauri-apps/api/core";
import { Activity, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/hooks/useLocale";
import {
  formatMs,
  LIVE_WATCH_INTERVAL_MS,
  LIVE_WATCH_MAX_SAMPLES,
  liveWatchSoftTipKeys,
  retainLiveWatchSamples,
  type LiveLatencyTick,
  type LiveWatchTipKey,
} from "@/lib/liveLatencyWatch";
import { clearLiveWatchBridge, publishLiveWatchBridge } from "@/lib/liveWatchBridge";
import { cn } from "@/lib/utils";

interface LiveLatencyWatchPanelProps {
  /** Disable Start while a full health check is in flight. */
  checkBusy?: boolean;
}

function Sparkline({ samples }: { samples: LiveLatencyTick[] }) {
  const width = 320;
  const height = 56;
  const pad = 4;

  const series: Array<{ key: keyof LiveLatencyTick; stroke: string }> = [
    { key: "gateway_ms", stroke: "var(--color-chart-1, #5b8def)" },
    { key: "internet_ms", stroke: "var(--color-chart-2, #3d9a78)" },
    { key: "dns_ms", stroke: "var(--color-chart-3, #c48a3a)" },
  ];

  const values = samples.flatMap((s) =>
    [s.gateway_ms, s.internet_ms, s.dns_ms].filter((v): v is number => v != null),
  );
  const max = Math.max(1, ...values);
  const n = Math.max(1, samples.length - 1);

  const pathFor = (key: "gateway_ms" | "internet_ms" | "dns_ms") => {
    const pts: string[] = [];
    samples.forEach((sample, index) => {
      const raw = sample[key];
      if (raw == null || !Number.isFinite(raw)) return;
      const x = pad + (index / n) * (width - pad * 2);
      const y = height - pad - (raw / max) * (height - pad * 2);
      pts.push(`${pts.length === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
    });
    return pts.join(" ");
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-14 w-full"
      aria-hidden="true"
      role="presentation"
    >
      {series.map((s) => {
        const d = pathFor(s.key as "gateway_ms" | "internet_ms" | "dns_ms");
        if (!d) return null;
        return (
          <path
            key={s.key}
            d={d}
            fill="none"
            stroke={s.stroke}
            strokeWidth="1.75"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

export function LiveLatencyWatchPanel({ checkBusy = false }: LiveLatencyWatchPanelProps) {
  const { t } = useLocale();
  const [running, setRunning] = useState(false);
  const [samples, setSamples] = useState<LiveLatencyTick[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [ticking, setTicking] = useState(false);
  const runningRef = useRef(false);
  const samplesRef = useRef<LiveLatencyTick[]>([]);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    samplesRef.current = samples;
  }, [samples]);

  useEffect(() => {
    if (!running) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const tick = async () => {
      if (cancelled || !runningRef.current) return;
      setTicking(true);
      try {
        const next = await invoke<LiveLatencyTick>("run_latency_watch_tick");
        if (cancelled || !runningRef.current) return;
        setError(null);
        const merged = retainLiveWatchSamples([...samplesRef.current, next]);
        samplesRef.current = merged;
        setSamples(merged);
        if (merged.length >= LIVE_WATCH_MAX_SAMPLES) {
          runningRef.current = false;
          setRunning(false);
          publishLiveWatchBridge(merged);
        }
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : String(err));
        runningRef.current = false;
        setRunning(false);
      } finally {
        setTicking(false);
        if (!cancelled && runningRef.current) {
          timer = setTimeout(() => void tick(), LIVE_WATCH_INTERVAL_MS);
        }
      }
    };

    void tick();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [running]);

  const last = samples[samples.length - 1];
  const tipKeys = !running ? liveWatchSoftTipKeys(samples) : [];
  const tipCopy: Record<LiveWatchTipKey, string> = {
    gatewaySpike: t("network.liveWatch.tipGateway"),
    internetHigh: t("network.liveWatch.tipInternet"),
    dnsSlow: t("network.liveWatch.tipDns"),
    steady: t("network.liveWatch.tipSteady"),
  };

  const summary = t("network.liveWatch.summary", {
    gateway: formatMs(last?.gateway_ms),
    internet: formatMs(last?.internet_ms),
    dns: formatMs(last?.dns_ms),
    count: String(samples.length),
  });

  return (
    <Card className="border-border/70 bg-muted/10 xl:col-span-2">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 text-primary flex size-8 items-center justify-center rounded-lg">
              <Activity className="size-4" />
            </div>
            <div>
              <CardTitle className="text-base">{t("network.liveWatch.title")}</CardTitle>
              <p className="text-muted-foreground text-xs">{t("network.liveWatch.description")}</p>
            </div>
          </div>
          {running ? (
            <Badge variant="info" className="motion-safe:animate-none">
              {t("network.liveWatch.watching")}
            </Badge>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {!running ? (
            <Button
              size="sm"
              disabled={checkBusy || ticking}
              onClick={() => {
                clearLiveWatchBridge();
                setSamples([]);
                setError(null);
                setRunning(true);
              }}
            >
              <Play className="size-3.5" />
              {t("network.liveWatch.start")}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setRunning(false);
                publishLiveWatchBridge(samplesRef.current);
              }}
            >
              <Pause className="size-3.5" />
              {t("network.liveWatch.stop")}
            </Button>
          )}
          <p className="text-muted-foreground text-xs">
            {t("network.liveWatch.autoStop", { max: String(LIVE_WATCH_MAX_SAMPLES) })}
          </p>
        </div>

        {error ? <p className="text-destructive text-xs">{error}</p> : null}

        {samples.length === 0 ? (
          <p className="text-muted-foreground text-sm">{t("network.liveWatch.empty")}</p>
        ) : (
          <>
            <div
              className="grid grid-cols-3 gap-2"
              aria-label={summary}
            >
              {(
                [
                  ["gateway", last?.gateway_ms],
                  ["internet", last?.internet_ms],
                  ["dns", last?.dns_ms],
                ] as const
              ).map(([id, value]) => (
                <div
                  key={id}
                  className="rounded-lg border border-border/60 bg-background/40 px-3 py-2"
                >
                  <p className="text-muted-foreground text-[0.68rem] font-medium tracking-wide uppercase">
                    {t(`network.liveWatch.${id}`)}
                  </p>
                  <p className="text-sm font-semibold tabular-nums">{formatMs(value)}</p>
                </div>
              ))}
            </div>

            <div
              className={cn(
                "rounded-lg border border-border/60 bg-background/30 p-2",
                "[&_path]:transition-none",
              )}
            >
              <Sparkline samples={samples} />
              <div className="text-muted-foreground mt-1 flex flex-wrap gap-3 text-[0.68rem]">
                <span className="inline-flex items-center gap-1">
                  <span className="bg-chart-1 size-1.5 rounded-full" style={{ background: "#5b8def" }} />
                  {t("network.liveWatch.gateway")}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="size-1.5 rounded-full" style={{ background: "#3d9a78" }} />
                  {t("network.liveWatch.internet")}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="size-1.5 rounded-full" style={{ background: "#c48a3a" }} />
                  {t("network.liveWatch.dns")}
                </span>
                <span className="ml-auto tabular-nums">
                  {samples.length}/{LIVE_WATCH_MAX_SAMPLES}
                </span>
              </div>
            </div>

            {last?.notes?.length ? (
              <ul className="text-muted-foreground list-disc space-y-0.5 pl-4 text-xs">
                {last.notes.slice(0, 3).map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : null}

            {tipKeys.length > 0 ? (
              <div className="space-y-1.5 rounded-lg border border-border/60 bg-muted/15 p-3">
                <p className="text-xs font-medium tracking-wide uppercase text-muted-foreground">
                  {t("network.liveWatch.nextSteps")}
                </p>
                <ul className="space-y-1 text-sm">
                  {tipKeys.map((key) => (
                    <li key={key}>{tipCopy[key]}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
