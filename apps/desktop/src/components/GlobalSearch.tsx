import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { createPortal } from "react-dom";
import {
  Activity,
  Globe,
  LayoutDashboard,
  Network,
  RefreshCw,
  Search,
  Settings,
  Shield,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { useLocale } from "@/hooks/useLocale";
import { useUiDensity } from "@/hooks/useUiDensity";
import type { NetworkSectionId } from "@/lib/networkSectionFocus";
import type { PathEvidenceFocusId } from "@/lib/pathEvidenceFocus";
import { cn } from "@/lib/utils";
import type { PageId } from "@/types";

export interface GlobalSearchAction {
  id: string;
  label: string;
  hint: string;
  keywords: string[];
  icon: ComponentType<{ className?: string }>;
  run: () => void;
}

type NavigateFn = (
  page: PageId,
  options?: { section?: NetworkSectionId; pathPanel?: PathEvidenceFocusId },
) => void;

interface GlobalSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: NavigateFn;
  onRunCheck: () => void;
}

type Translate = (key: string, vars?: Record<string, string | number | null | undefined>) => string;

function buildActions(
  onNavigate: NavigateFn,
  onRunCheck: () => void,
  t: Translate,
  ensureAdvanced: () => void,
): GlobalSearchAction[] {
  return [
    {
      id: "overview",
      label: t("nav.overview"),
      hint: t("search.overviewHint"),
      keywords: ["home", "dashboard", "health", "trends", "总览"],
      icon: LayoutDashboard,
      run: () => onNavigate("overview"),
    },
    {
      id: "dns",
      label: t("nav.dns"),
      hint: t("search.dnsHint"),
      keywords: ["dns", "resolver", "assist"],
      icon: Globe,
      run: () => onNavigate("dns"),
    },
    {
      id: "connect",
      label: t("nav.connect"),
      hint: t("search.connectHint"),
      keywords: ["connect", "proxy", "clash", "mihomo", "连接"],
      icon: Activity,
      run: () => onNavigate("connect"),
    },
    {
      id: "protect",
      label: t("nav.protect"),
      hint: t("search.protectHint"),
      keywords: ["protect", "dnd", "quiet", "notify", "alerts", "防护"],
      icon: Shield,
      run: () => onNavigate("protect"),
    },
    {
      id: "network",
      label: t("nav.network"),
      hint: t("search.networkHint"),
      keywords: ["network", "environment", "probe", "throughput", "网络"],
      icon: Network,
      run: () => onNavigate("network"),
    },
    {
      id: "network-live",
      label: t("network.liveWatch.title"),
      hint: t("search.liveWatchHint"),
      keywords: [
        "live",
        "latency",
        "watch",
        "rtt",
        "sparkline",
        "gateway",
        "ping",
        "实时",
        "延迟",
        "观察",
      ],
      icon: Activity,
      run: () => {
        ensureAdvanced();
        onNavigate("network", { section: "network-live" });
      },
    },
    {
      id: "network-stability",
      label: t("network.stability.title"),
      hint: t("search.stabilityHint"),
      keywords: ["stability", "bufferbloat", "sqm", "qos", "mtu", "稳定性", "缓冲"],
      icon: Activity,
      run: () => {
        ensureAdvanced();
        onNavigate("network", { section: "network-stability" });
      },
    },
    {
      id: "network-link",
      label: t("network.link.title"),
      hint: t("search.linkHint"),
      keywords: ["link", "wifi", "ethernet", "signal", "noise", "链路", "无线"],
      icon: Network,
      run: () => {
        ensureAdvanced();
        onNavigate("network", { section: "network-link" });
      },
    },
    {
      id: "network-integrity",
      label: t("search.integrityLabel"),
      hint: t("search.integrityHint"),
      keywords: ["integrity", "listeners", "arp", "cert", "完整性"],
      icon: Shield,
      run: () => {
        ensureAdvanced();
        onNavigate("network", { section: "network-integrity" });
      },
    },
    {
      id: "network-throughput",
      label: t("search.throughputLabel"),
      hint: t("search.throughputHint"),
      keywords: ["throughput", "bandwidth", "mbps", "upload", "download", "吞吐"],
      icon: Activity,
      run: () => {
        ensureAdvanced();
        onNavigate("network", { section: "network-throughput" });
      },
    },
    {
      id: "network-tunnel",
      label: t("pathFocus.panel.tunnelCompare"),
      hint: t("search.tunnelHint"),
      keywords: ["tunnel", "vpn", "tor", "compare", "隧道"],
      icon: Activity,
      run: () => {
        ensureAdvanced();
        onNavigate("network", { section: "network-path", pathPanel: "tunnel_compare" });
      },
    },
    {
      id: "network-upstream",
      label: t("pathFocus.panel.upstreamPool"),
      hint: t("search.upstreamHint"),
      keywords: ["upstream", "pool", "nodes", "airport", "上游", "节点池"],
      icon: Network,
      run: () => {
        ensureAdvanced();
        onNavigate("network", { section: "network-path", pathPanel: "upstream_pool" });
      },
    },
    {
      id: "settings",
      label: t("nav.settings"),
      hint: t("search.settingsHint"),
      keywords: [
        "settings",
        "theme",
        "language",
        "locale",
        "dark",
        "density",
        "quick",
        "advanced",
        "monitor",
        "update",
        "设置",
        "语言",
      ],
      icon: Settings,
      run: () => onNavigate("settings"),
    },
    {
      id: "run-check",
      label: t("header.runCheck"),
      hint: t("search.runCheckHint"),
      keywords: ["check", "scan", "refresh", "health"],
      icon: RefreshCw,
      run: () => onRunCheck(),
    },
  ];
}

function matchesQuery(action: GlobalSearchAction, query: string): boolean {
  const haystack = [action.label, action.hint, ...action.keywords]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

export function useGlobalSearchShortcut(onOpen: () => void) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpen();
        return;
      }

      if (!typing && event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        onOpen();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpen]);
}

export function GlobalSearchTrigger({ onOpen }: { onOpen: () => void }) {
  const { t } = useLocale();
  const isMac =
    typeof navigator !== "undefined" && /Mac|iPhone|iPad/i.test(navigator.platform);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="text-muted-foreground hover:border-primary/30 hover:bg-muted/65 hover:text-foreground hover:shadow-[0_0_16px_-8px] hover:shadow-primary/40 flex w-full items-center gap-2 rounded-lg border border-border/60 bg-muted/25 px-2.5 py-2.5 text-left text-xs transition-all"
      aria-label={t("search.placeholder")}
    >
      <Search className="size-3.5 shrink-0 opacity-80" aria-hidden />
      <span className="min-w-0 flex-1 truncate">{t("search.placeholder")}</span>
      <kbd className="bg-muted/50 text-muted-foreground hidden rounded px-1.5 py-0.5 font-mono text-[0.62rem] sm:inline">
        {isMac ? "⌘K" : t("search.shortcut")}
      </kbd>
    </button>
  );
}

export function GlobalSearch({
  open,
  onOpenChange,
  onNavigate,
  onRunCheck,
}: GlobalSearchProps) {
  const { t } = useLocale();
  const { setMode } = useUiDensity();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo(
    () =>
      buildActions(onNavigate, onRunCheck, t, () => {
        setMode("advanced");
      }),
    [onNavigate, onRunCheck, t, setMode],
  );

  const filtered = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return actions;
    return actions.filter((action) => matchesQuery(action, trimmed));
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, Math.max(filtered.length - 1, 0)));
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
        return;
      }
      if (event.key === "Enter") {
        const action = filtered[activeIndex];
        if (!action) return;
        event.preventDefault();
        action.run();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, open, onOpenChange]);

  if (!open || typeof document === "undefined") return null;

  // Portal to body so hub-shell stacking rules cannot turn this into a flex sibling
  // that paints below the stage (the previous “detached palette” bug).
  return createPortal(
    <div
      data-hub-overlay
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-3 pt-[max(3.5rem,min(12vh,5.5rem))] pb-6 backdrop-blur-[2px]"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("search.placeholder")}
        className="surface-panel border-border/70 flex max-h-[min(28rem,calc(100dvh-6rem))] w-full max-w-md flex-col overflow-hidden rounded-xl border shadow-lg"
      >
        <div className="flex shrink-0 items-center gap-2 border-b border-border/60 px-3 py-2.5">
          <Search className="text-muted-foreground size-4 shrink-0" aria-hidden />
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search.dialogPlaceholder")}
            className="border-0 bg-transparent shadow-none focus-visible:ring-0"
            aria-autocomplete="list"
            aria-controls="global-search-results"
          />
          <kbd className="text-muted-foreground shrink-0 rounded border border-border/60 px-1.5 py-0.5 font-mono text-[0.62rem]">
            Esc
          </kbd>
        </div>

        <ul
          id="global-search-results"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5"
          role="listbox"
        >
          {filtered.length === 0 ? (
            <li className="text-muted-foreground px-3 py-6 text-center text-sm">
              {t("search.empty")}
            </li>
          ) : (
            filtered.map((action, index) => {
              const Icon = action.icon;
              const active = index === activeIndex;
              return (
                <li key={action.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                      active
                        ? "hub-rail-active bg-primary text-primary-foreground"
                        : "hover:bg-muted/70 text-foreground",
                    )}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      action.run();
                      onOpenChange(false);
                    }}
                  >
                    <Icon
                      className={cn("size-4 shrink-0", active ? "opacity-100" : "opacity-80")}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{action.label}</span>
                      <span
                        className={cn(
                          "block truncate text-[0.68rem]",
                          active ? "text-primary-foreground/80" : "text-muted-foreground",
                        )}
                      >
                        {action.hint}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
