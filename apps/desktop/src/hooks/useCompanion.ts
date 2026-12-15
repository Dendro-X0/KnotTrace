import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { useCallback, useEffect, useState } from "react";

import type { NetworkSectionId } from "@/lib/networkSectionFocus";
import type { PathEvidenceFocusId } from "@/lib/pathEvidenceFocus";
import { buildProtectReviewNote } from "@/lib/protectReviewPass";
import { invokeErrorMessage } from "@/lib/utils";
import type {
  AppCapabilities,
  AutoProtectLogEntry,
  AutoProtectResult,
  BenchmarkSnapshot,
  ConnectConfig,
  ConnectRecommendation,
  AiExplainSettings,
  AutorunSettings,
  SuspiciousActivitySettings,
  ProcessEgressSettings,
  CloudExplainResult,
  DiagnosticBundle,
  DnsAssistRecommendation,
  LocalExplainReport,
  DnsAssistState,
  DnsIntegritySettings,
  HealthReport,
  HistoryTrendPoint,
  SuspiciousActivitySnapshot,
  LocalCapsRepairResult,
  LocalCapsState,
  LocalRepairActionKind,
  LocalRepairResult,
  MonitorStatus,
  MtuAssistRepairResult,
  MtuAssistState,
  PageId,
  ProxyPathComparison,
  ProtectAction,
  ProtectAlert,
  ProtectSettings,
  ProtectStatus,
  ThroughputProbeResult,
  ThroughputSettings,
  UpdateCheck,
  UpdateProgress,
} from "@/types";
import { isPageId, PAGE_STORAGE_KEY } from "@/types";

export interface ProtectReviewPassOutcome {
  note: string;
  fingerprints: string[];
}

export function useCompanion() {
  const [page, setPage] = useState<PageId>("overview");
  const [networkSectionFocus, setNetworkSectionFocus] = useState<NetworkSectionId | null>(null);
  const [pathPanelFocus, setPathPanelFocus] = useState<PathEvidenceFocusId | null>(null);
  const [checking, setChecking] = useState(false);
  const [report, setReport] = useState<HealthReport | null>(null);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [history, setHistory] = useState<HealthReport[]>([]);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [trends, setTrends] = useState<HistoryTrendPoint[]>([]);
  const [trendsError, setTrendsError] = useState<string | null>(null);
  const [monitorStatus, setMonitorStatus] = useState<MonitorStatus | null>(null);
  const [monitorError, setMonitorError] = useState<string | null>(null);

  const [dnsRecommendation, setDnsRecommendation] = useState<DnsAssistRecommendation | null>(null);
  const [dnsState, setDnsState] = useState<DnsAssistState | null>(null);
  const [dnsSummary, setDnsSummary] = useState("Analyzing whether a faster DNS resolver could help.");
  const [dnsError, setDnsError] = useState<string | null>(null);
  const [dnsApplying, setDnsApplying] = useState(false);
  const [dnsRestoring, setDnsRestoring] = useState(false);
  const [localCapsState, setLocalCapsState] = useState<LocalCapsState | null>(null);
  const [localCapsError, setLocalCapsError] = useState<string | null>(null);
  const [localCapsApplying, setLocalCapsApplying] = useState(false);
  const [localCapsRestoring, setLocalCapsRestoring] = useState(false);
  const [mtuAssistState, setMtuAssistState] = useState<MtuAssistState | null>(null);
  const [mtuAssistError, setMtuAssistError] = useState<string | null>(null);
  const [mtuAssistApplying, setMtuAssistApplying] = useState(false);
  const [mtuAssistRestoring, setMtuAssistRestoring] = useState(false);
  const [localRepairRunning, setLocalRepairRunning] = useState<LocalRepairActionKind | null>(null);
  const [localRepairError, setLocalRepairError] = useState<string | null>(null);
  const [integritySettings, setIntegritySettings] = useState<DnsIntegritySettings | null>(null);
  const [integritySettingsError, setIntegritySettingsError] = useState<string | null>(null);
  const [integritySettingsSaving, setIntegritySettingsSaving] = useState(false);
  const [benchmarkSnapshots, setBenchmarkSnapshots] = useState<BenchmarkSnapshot[]>([]);
  const [benchmarkError, setBenchmarkError] = useState<string | null>(null);
  const [benchmarkSaving, setBenchmarkSaving] = useState(false);

  const [throughputSettings, setThroughputSettings] = useState<ThroughputSettings | null>(null);
  const [throughputResult, setThroughputResult] = useState<ThroughputProbeResult | null>(null);
  const [throughputError, setThroughputError] = useState<string | null>(null);
  const [throughputRunning, setThroughputRunning] = useState(false);
  const [throughputSaving, setThroughputSaving] = useState(false);
  const [proxyComparison, setProxyComparison] = useState<ProxyPathComparison | null>(null);
  const [proxyComparisonError, setProxyComparisonError] = useState<string | null>(null);
  const [proxyComparing, setProxyComparing] = useState(false);

  const [connectRecommendation, setConnectRecommendation] =
    useState<ConnectRecommendation | null>(null);
  const [connectSummary, setConnectSummary] = useState(
    "Looking for Mihomo or sing-box on your machine.",
  );
  const [connectError, setConnectError] = useState<string | null>(null);
  const [connectApiBase, setConnectApiBase] = useState("");
  const [connectSecret, setConnectSecret] = useState("");
  const [connectSaving, setConnectSaving] = useState(false);
  const [connectApplying, setConnectApplying] = useState(false);

  const [protectStatus, setProtectStatus] = useState<ProtectStatus | null>(null);
  const [protectError, setProtectError] = useState<string | null>(null);
  const [autoProtectNote, setAutoProtectNote] = useState("");
  const [autoProtectLog, setAutoProtectLog] = useState<AutoProtectLogEntry[]>([]);
  const [autoProtectLogError, setAutoProtectLogError] = useState<string | null>(null);
  const [appVersion, setAppVersion] = useState<string | null>(null);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [updateCheck, setUpdateCheck] = useState<UpdateCheck | null>(null);
  const [updateChecking, setUpdateChecking] = useState(false);
  const [updateInstalling, setUpdateInstalling] = useState(false);
  const [updateProgress, setUpdateProgress] = useState<UpdateProgress | null>(null);
  const [bootstrapping, setBootstrapping] = useState(true);
  const [capabilities, setCapabilities] = useState<AppCapabilities | null>(null);

  const navigate = useCallback(
    (
      next: PageId,
      options?: { section?: NetworkSectionId; pathPanel?: PathEvidenceFocusId },
    ) => {
      setPage(next);
      if (next === "network") {
        setNetworkSectionFocus(options?.section ?? null);
        setPathPanelFocus(options?.pathPanel ?? null);
      } else {
        setNetworkSectionFocus(null);
        setPathPanelFocus(null);
      }
      try {
        sessionStorage.setItem(PAGE_STORAGE_KEY, next);
      } catch {
        // Storage may be unavailable.
      }
    },
    [],
  );

  const clearNetworkSectionFocus = useCallback(() => {
    setNetworkSectionFocus(null);
  }, []);

  const clearPathPanelFocus = useCallback(() => {
    setPathPanelFocus(null);
  }, []);

  const refreshHistory = useCallback(async () => {
    try {
      const items = await invoke<HealthReport[]>("get_history", { limit: 6 });
      setHistory(items);
      setHistoryError(null);
    } catch {
      setHistory([]);
      setHistoryError("History unavailable.");
    }
  }, []);

  const refreshTrends = useCallback(async () => {
    try {
      const points = await invoke<HistoryTrendPoint[]>("get_history_trends", { limit: 48 });
      setTrends(points);
      setTrendsError(null);
    } catch {
      setTrends([]);
      setTrendsError("Trend data is unavailable right now.");
    }
  }, []);

  const refreshMonitorStatus = useCallback(async () => {
    try {
      const status = await invoke<MonitorStatus>("get_monitor_status");
      setMonitorStatus(status);
      setMonitorError(null);
    } catch {
      setMonitorStatus(null);
      setMonitorError("Background monitor: unavailable");
    }
  }, []);

  const refreshAssist = useCallback(async () => {
    try {
      const [recommendation, state] = await Promise.all([
        invoke<DnsAssistRecommendation>("recommend_dns"),
        invoke<DnsAssistState>("get_dns_assist_state"),
      ]);
      setDnsRecommendation(recommendation);
      setDnsState(state);
      setDnsError(null);

      if (state.active && state.backup) {
        setDnsSummary(
          `Using ${state.backup.applied_resolver} on ${state.backup.interface_alias}. You can restore your previous DNS at any time.`,
        );
      } else {
        setDnsSummary(recommendation.reason);
      }
    } catch (error) {
      setDnsRecommendation(null);
      setDnsState(null);
      setDnsSummary(
        error instanceof Error ? error.message : "DNS assist is unavailable right now.",
      );
      setDnsError(error instanceof Error ? error.message : "DNS assist is unavailable right now.");
    }
  }, []);

  const refreshLocalCaps = useCallback(async () => {
    try {
      const state = await invoke<LocalCapsState>("get_local_caps_state");
      setLocalCapsState(state);
      setLocalCapsError(null);
    } catch (error) {
      setLocalCapsState(null);
      setLocalCapsError(
        error instanceof Error ? error.message : "Local caps status unavailable.",
      );
    }
  }, []);

  const refreshMtuAssist = useCallback(async () => {
    try {
      const state = await invoke<MtuAssistState>("get_mtu_assist_state");
      setMtuAssistState(state);
      setMtuAssistError(null);
    } catch (error) {
      setMtuAssistState(null);
      setMtuAssistError(
        error instanceof Error ? error.message : "MTU assist status unavailable.",
      );
    }
  }, []);

  const loadConnectConfig = useCallback(async () => {
    try {
      const config = await invoke<ConnectConfig | null>("get_connect_config");
      if (config?.api_base) setConnectApiBase(config.api_base);
      if (config?.secret) setConnectSecret(config.secret);
    } catch {
      // Optional config.
    }
  }, []);

  const refreshConnect = useCallback(async () => {
    try {
      await invoke<ConnectConfig | null>("discover_connect");
      const recommendation = await invoke<ConnectRecommendation>("recommend_connect");
      setConnectRecommendation(recommendation);
      setConnectSummary(recommendation.reason);
      setConnectError(null);
      await loadConnectConfig();
    } catch (error) {
      setConnectRecommendation(null);
      setConnectSummary(
        error instanceof Error ? error.message : "Connect assist is unavailable right now.",
      );
      setConnectError(
        error instanceof Error ? error.message : "Connect assist is unavailable right now.",
      );
    }
  }, [loadConnectConfig]);

  const refreshProtect = useCallback(async () => {
    try {
      const status = await invoke<ProtectStatus>("get_protect_status");
      setProtectStatus(status);
      setProtectError(null);
    } catch (error) {
      setProtectStatus(null);
      setProtectError(
        error instanceof Error ? error.message : "Protect status unavailable.",
      );
    }
  }, []);

  const refreshAutoProtectLog = useCallback(async () => {
    try {
      const entries = await invoke<AutoProtectLogEntry[]>("list_auto_protect_log", {
        limit: 20,
      });
      setAutoProtectLog(entries);
      setAutoProtectLogError(null);
    } catch (error) {
      setAutoProtectLog([]);
      setAutoProtectLogError(
        error instanceof Error ? error.message : "Automatic action history unavailable.",
      );
    }
  }, []);

  const refreshIntegritySettings = useCallback(async () => {
    try {
      const settings = await invoke<DnsIntegritySettings>("get_dns_integrity_settings");
      setIntegritySettings(settings);
      setIntegritySettingsError(null);
    } catch (error) {
      setIntegritySettings(null);
      setIntegritySettingsError(
        error instanceof Error ? error.message : "Could not load integrity settings.",
      );
    }
  }, []);

  const refreshBenchmarks = useCallback(async () => {
    try {
      const snapshots = await invoke<BenchmarkSnapshot[]>("list_benchmarks");
      setBenchmarkSnapshots(snapshots);
      setBenchmarkError(null);
    } catch (error) {
      setBenchmarkSnapshots([]);
      setBenchmarkError(
        error instanceof Error ? error.message : "Could not load benchmark snapshots.",
      );
    }
  }, []);

  const refreshThroughputSettings = useCallback(async () => {
    try {
      const settings = await invoke<ThroughputSettings>("get_throughput_settings");
      setThroughputSettings(settings);
      setThroughputError(null);
    } catch (error) {
      setThroughputSettings(null);
      setThroughputError(
        error instanceof Error ? error.message : "Could not load throughput settings.",
      );
    }
  }, []);

  const loadAppInfo = useCallback(async () => {
    try {
      const info = await invoke<{ name: string; version: string }>("get_app_info");
      setAppVersion(info.version);
    } catch {
      setAppVersion(null);
    }
  }, []);

  const checkForUpdates = useCallback(async () => {
    setUpdateChecking(true);
    setUpdateError(null);
    try {
      const result = await invoke<UpdateCheck>("check_for_updates");
      setUpdateCheck(result);
    } catch (error) {
      setUpdateCheck(null);
      setUpdateError(
        invokeErrorMessage(
          error,
          "Could not check for updates (GitHub may be blocked by proxy/VPN).",
        ),
      );
    } finally {
      setUpdateChecking(false);
    }
  }, []);

  const openUpdateRelease = useCallback(async () => {
    const url =
      updateCheck?.release_url?.trim() ||
      "https://github.com/Dendro-X0/KnotTrace/releases/latest";
    try {
      const { openUrl } = await import("@tauri-apps/plugin-opener");
      await openUrl(url);
      setUpdateError(null);
    } catch (error) {
      setUpdateError(invokeErrorMessage(error, "Could not open the GitHub release page."));
    }
  }, [updateCheck?.release_url]);

  const installUpdate = useCallback(async () => {
    setUpdateInstalling(true);
    setUpdateError(null);
    setUpdateProgress({ phase: "started", downloaded: 0, total: null });
    try {
      await invoke("install_update");
      const { relaunch } = await import("@tauri-apps/plugin-process");
      await relaunch();
    } catch (error) {
      setUpdateInstalling(false);
      setUpdateProgress(null);
      setUpdateError(invokeErrorMessage(error, "Update install failed."));
    }
  }, []);

  const runCheck = useCallback(async () => {
    setChecking(true);
    setCheckError(null);
    try {
      const next = await invoke<HealthReport>("run_check");
      setReport(next);
      await Promise.all([
        refreshHistory(),
        refreshMonitorStatus(),
        refreshAssist(),
        refreshLocalCaps(),
        refreshMtuAssist(),
        refreshConnect(),
        refreshProtect(),
        refreshTrends(),
        refreshIntegritySettings(),
        refreshBenchmarks(),
      ]);
    } catch (error) {
      setCheckError(invokeErrorMessage(error, "Health check failed."));
    } finally {
      setChecking(false);
    }
  }, [
    refreshAssist,
    refreshLocalCaps,
    refreshMtuAssist,
    refreshBenchmarks,
    refreshConnect,
    refreshHistory,
    refreshIntegritySettings,
    refreshMonitorStatus,
    refreshProtect,
    refreshTrends,
  ]);

  const saveIntegritySettings = useCallback(
    async (verificationDomains: string[]) => {
      setIntegritySettingsSaving(true);
      try {
        const settings = await invoke<DnsIntegritySettings>("set_dns_integrity_settings", {
          verificationDomains,
        });
        setIntegritySettings(settings);
        setIntegritySettingsError(null);
        await runCheck();
      } catch (error) {
        setIntegritySettingsError(
          error instanceof Error ? error.message : "Could not save integrity settings.",
        );
        throw error;
      } finally {
        setIntegritySettingsSaving(false);
      }
    },
    [runCheck],
  );

  const saveBenchmark = useCallback(
    async (input: {
      label: string;
      downloadMbps?: number;
      uploadMbps?: number;
      pingMs?: number;
      notes?: string;
    }) => {
      setBenchmarkSaving(true);
      try {
        await invoke<BenchmarkSnapshot>("save_benchmark", {
          label: input.label,
          downloadMbps: input.downloadMbps ?? null,
          uploadMbps: input.uploadMbps ?? null,
          pingMs: input.pingMs ?? null,
          notes: input.notes ?? null,
        });
        await refreshBenchmarks();
        setBenchmarkError(null);
      } catch (error) {
        setBenchmarkError(
          error instanceof Error ? error.message : "Could not save benchmark snapshot.",
        );
        throw error;
      } finally {
        setBenchmarkSaving(false);
      }
    },
    [refreshBenchmarks],
  );

  const exportDiagnosticBundle = useCallback(async (includeSsid = false) => {
    const bundle = await invoke<DiagnosticBundle>("export_diagnostic_bundle", {
      includeSsid,
    });
    return `${JSON.stringify(bundle, null, 2)}\n\n---\n${bundle.ai_prompt_template}\n`;
  }, []);

  const explainLocally = useCallback(async () => {
    return invoke<LocalExplainReport>("explain_locally_report");
  }, []);

  const getAiExplainSettings = useCallback(async () => {
    return invoke<AiExplainSettings>("get_ai_explain_settings");
  }, []);

  const setAiExplainSettings = useCallback(
    async (update: {
      cloudEnabled: boolean;
      provider: AiExplainSettings["provider"];
      baseUrl: string;
      model: string;
      includeSsid: boolean;
      consentAck: boolean;
      apiKey?: string | null;
    }) => {
      return invoke<AiExplainSettings>("set_ai_explain_settings", { update });
    },
    [],
  );

  const clearAiExplainKey = useCallback(async () => {
    return invoke<AiExplainSettings>("clear_ai_explain_key");
  }, []);

  const explainWithCloud = useCallback(async () => {
    return invoke<CloudExplainResult>("explain_with_cloud");
  }, []);

  const getProcessEgressSettings = useCallback(async () => {
    return invoke<ProcessEgressSettings>("get_process_egress_settings");
  }, []);

  const setProcessEgressSettings = useCallback(
    async (update: { enabled: boolean; consentAck: boolean }) => {
      return invoke<ProcessEgressSettings>("set_process_egress_settings", { update });
    },
    [],
  );

  const getAutorunSettings = useCallback(async () => {
    return invoke<AutorunSettings>("get_autorun_settings");
  }, []);

  const setAutorunSettings = useCallback(
    async (update: { enabled: boolean; consentAck: boolean }) => {
      return invoke<AutorunSettings>("set_autorun_settings", { update });
    },
    [],
  );

  const getSuspiciousActivitySettings = useCallback(async () => {
    return invoke<SuspiciousActivitySettings>("get_suspicious_activity_settings");
  }, []);

  const setSuspiciousActivitySettings = useCallback(
    async (update: { enabled: boolean; consentAck: boolean }) => {
      return invoke<SuspiciousActivitySettings>("set_suspicious_activity_settings", { update });
    },
    [],
  );

  const runScriptRiskScan = useCallback(async () => {
    return invoke<SuspiciousActivitySnapshot>("run_script_risk_scan_now");
  }, []);

  const deleteBenchmark = useCallback(
    async (id: string) => {
      try {
        await invoke("delete_benchmark", { id });
        await refreshBenchmarks();
        setBenchmarkError(null);
      } catch (error) {
        setBenchmarkError(
          error instanceof Error ? error.message : "Could not delete benchmark snapshot.",
        );
      }
    },
    [refreshBenchmarks],
  );

  const saveThroughputSettings = useCallback(
    async (downloadBytes: number, uploadBytes: number) => {
      setThroughputSaving(true);
      try {
        const settings = await invoke<ThroughputSettings>("set_throughput_settings", {
          downloadBytes,
          uploadBytes,
        });
        setThroughputSettings(settings);
        setThroughputError(null);
      } catch (error) {
        setThroughputError(
          error instanceof Error ? error.message : "Could not save throughput settings.",
        );
        throw error;
      } finally {
        setThroughputSaving(false);
      }
    },
    [],
  );

  const runThroughputTest = useCallback(async () => {
    setThroughputRunning(true);
    try {
      const result = await invoke<ThroughputProbeResult>("run_throughput_test");
      setThroughputResult(result);
      setThroughputError(null);
    } catch (error) {
      setThroughputResult(null);
      setThroughputError(
        error instanceof Error ? error.message : "Throughput test failed.",
      );
      throw error;
    } finally {
      setThroughputRunning(false);
    }
  }, []);

  const compareProxyPaths = useCallback(async (groupName: string) => {
    setProxyComparing(true);
    try {
      const result = await invoke<ProxyPathComparison>("compare_proxy_paths", { groupName });
      setProxyComparison(result);
      setProxyComparisonError(null);
    } catch (error) {
      setProxyComparison(null);
      setProxyComparisonError(
        error instanceof Error ? error.message : "Proxy path comparison failed.",
      );
      throw error;
    } finally {
      setProxyComparing(false);
    }
  }, []);

  const setMonitorEnabled = useCallback(
    async (enabled: boolean) => {
      try {
        await invoke("set_monitor_enabled", { enabled });
        await refreshMonitorStatus();
      } catch (error) {
        setMonitorError(
          error instanceof Error ? error.message : "Could not update monitor setting.",
        );
        throw error;
      }
    },
    [refreshMonitorStatus],
  );

  const applyRecommendedDns = useCallback(async () => {
    const resolver = dnsRecommendation?.recommended?.resolver;
    if (!resolver) return;

    setDnsApplying(true);
    try {
      const result = await invoke<{ message: string; kept: boolean }>("apply_dns", { resolver });
      setDnsSummary(result.message);
      await runCheck();
      await refreshAssist();
    } catch (error) {
      setDnsSummary(error instanceof Error ? error.message : "Could not apply DNS.");
      await refreshAssist();
    } finally {
      setDnsApplying(false);
    }
  }, [dnsRecommendation, refreshAssist, runCheck]);

  const restoreDns = useCallback(async () => {
    setDnsRestoring(true);
    try {
      const message = await invoke<string>("restore_dns");
      setDnsSummary(message);
      await runCheck();
      await refreshAssist();
    } catch (error) {
      setDnsSummary(error instanceof Error ? error.message : "Could not restore DNS.");
      await refreshAssist();
    } finally {
      setDnsRestoring(false);
    }
  }, [refreshAssist, runCheck]);

  const applyLocalCaps = useCallback(async () => {
    setLocalCapsApplying(true);
    try {
      const result = await invoke<LocalCapsRepairResult>("apply_local_caps");
      setLocalCapsError(result.kept ? null : result.message);
      await runCheck();
      await refreshLocalCaps();
    } catch (error) {
      setLocalCapsError(
        error instanceof Error ? error.message : "Could not apply local caps repair.",
      );
      await refreshLocalCaps();
    } finally {
      setLocalCapsApplying(false);
    }
  }, [refreshLocalCaps, runCheck]);

  const restoreLocalCaps = useCallback(async () => {
    setLocalCapsRestoring(true);
    try {
      await invoke<string>("restore_local_caps");
      setLocalCapsError(null);
      await runCheck();
      await refreshLocalCaps();
    } catch (error) {
      setLocalCapsError(
        error instanceof Error ? error.message : "Could not restore local caps.",
      );
      await refreshLocalCaps();
    } finally {
      setLocalCapsRestoring(false);
    }
  }, [refreshLocalCaps, runCheck]);

  const applyMtuAssist = useCallback(async () => {
    setMtuAssistApplying(true);
    try {
      const result = await invoke<MtuAssistRepairResult>("apply_mtu_assist");
      setMtuAssistError(result.kept ? null : result.message);
      await runCheck();
      await refreshMtuAssist();
    } catch (error) {
      setMtuAssistError(
        error instanceof Error ? error.message : "Could not apply MTU clamp.",
      );
      await refreshMtuAssist();
    } finally {
      setMtuAssistApplying(false);
    }
  }, [refreshMtuAssist, runCheck]);

  const restoreMtuAssist = useCallback(async () => {
    setMtuAssistRestoring(true);
    try {
      await invoke<string>("restore_mtu_assist");
      setMtuAssistError(null);
      await runCheck();
      await refreshMtuAssist();
    } catch (error) {
      setMtuAssistError(
        error instanceof Error ? error.message : "Could not restore MTU.",
      );
      await refreshMtuAssist();
    } finally {
      setMtuAssistRestoring(false);
    }
  }, [refreshMtuAssist, runCheck]);

  const runLocalRepair = useCallback(
    async (action: LocalRepairActionKind) => {
      setLocalRepairRunning(action);
      try {
        const result = await invoke<LocalRepairResult>("run_local_repair", { action });
        setLocalRepairError(result.success ? null : result.message);
        await runCheck();
      } catch (error) {
        setLocalRepairError(
          error instanceof Error ? error.message : "Local repair action failed.",
        );
      } finally {
        setLocalRepairRunning(null);
      }
    },
    [runCheck],
  );

  const saveConnectConfig = useCallback(async () => {
    setConnectSaving(true);
    try {
      await invoke("set_connect_config", {
        apiBase: connectApiBase.trim(),
        secret: connectSecret.trim() || null,
      });
      await refreshConnect();
    } catch (error) {
      setConnectSummary(
        error instanceof Error ? error.message : "Could not save API settings.",
      );
    } finally {
      setConnectSaving(false);
    }
  }, [connectApiBase, connectSecret, refreshConnect]);

  const applyRecommendedConnect = useCallback(async () => {
    setConnectApplying(true);
    try {
      const result = await invoke<{ message: string }>("apply_recommended_connect");
      setConnectSummary(result.message);
      await runCheck();
      await refreshConnect();
    } catch (error) {
      setConnectSummary(
        error instanceof Error ? error.message : "Could not switch proxy node.",
      );
      await refreshConnect();
    } finally {
      setConnectApplying(false);
    }
  }, [refreshConnect, runCheck]);

  const saveProtectSettings = useCallback(
    async (partial: Partial<ProtectSettings>) => {
      const current = await invoke<ProtectSettings>("get_protect_settings");
      const next: ProtectSettings = { ...current, ...partial };
      await invoke("set_protect_settings", { settings: next });
      await refreshProtect();
    },
    [refreshProtect],
  );

  const handleProtectAction = useCallback(
    (kind: ProtectAction["kind"]) => {
      if (kind === "dns_assist") {
        navigate("dns");
        void refreshAssist();
        return;
      }
      if (kind === "connect_assist") {
        navigate("connect");
        void refreshConnect();
        return;
      }
      void runCheck();
    },
    [navigate, refreshAssist, refreshConnect, runCheck],
  );

  /** One-click Protect review: apply eligible reversible assists, then caller acknowledges rows. */
  const processProtectReview = useCallback(
    async (alerts: ProtectAlert[]): Promise<ProtectReviewPassOutcome> => {
      const { alertFingerprint } = await import("@/lib/protectReviewPass");
      const fingerprints = alerts.map(alertFingerprint);
      const skipped: string[] = [];
      let appliedDns = false;
      let appliedConnect = false;
      let dnsMessage: string | null = null;
      let connectMessage: string | null = null;

      try {
        const dnsRec = await invoke<DnsAssistRecommendation>("recommend_dns");
        setDnsRecommendation(dnsRec);
        const resolver = dnsRec.recommended?.resolver;
        const dnsHinted = alerts.some((a) =>
          a.actions.some((action) => action.kind === "dns_assist"),
        );
        if (resolver && (dnsRec.should_apply || dnsHinted)) {
          try {
            const result = await invoke<{ message: string; kept: boolean }>("apply_dns", {
              resolver,
            });
            appliedDns = result.kept !== false;
            dnsMessage = result.message;
            setDnsSummary(result.message);
          } catch (error) {
            skipped.push(error instanceof Error ? error.message : "DNS assist failed");
          }
        } else if (!resolver) {
          skipped.push(dnsRec.reason || "No DNS recommendation available");
        } else {
          skipped.push(dnsRec.reason || "DNS already acceptable");
        }
      } catch (error) {
        skipped.push(error instanceof Error ? error.message : "DNS recommend unavailable");
      }

      try {
        await invoke<ConnectConfig | null>("discover_connect");
        const connectRec = await invoke<ConnectRecommendation>("recommend_connect");
        setConnectRecommendation(connectRec);
        setConnectSummary(connectRec.reason);
        if (connectRec.should_apply) {
          try {
            const result = await invoke<{ message: string }>("apply_recommended_connect");
            appliedConnect = true;
            connectMessage = result.message;
            setConnectSummary(result.message);
          } catch (error) {
            skipped.push(error instanceof Error ? error.message : "Connect assist failed");
          }
        } else {
          skipped.push(connectRec.reason || "Connect assist not eligible");
        }
      } catch (error) {
        skipped.push(error instanceof Error ? error.message : "Connect unavailable");
      }

      if (appliedDns || appliedConnect) {
        await runCheck();
        await refreshAssist();
        await refreshConnect();
        await refreshProtect();
      }

      const note = buildProtectReviewNote({
        appliedDns,
        appliedConnect,
        dnsMessage,
        connectMessage,
        acknowledgedCount: fingerprints.length,
        skipped: appliedDns || appliedConnect
          ? skipped.filter((s) => !/not eligible|No DNS recommendation/i.test(s))
          : skipped,
      });

      return { note, fingerprints };
    },
    [refreshAssist, refreshConnect, refreshProtect, runCheck],
  );

  const applyAutoProtectResult = useCallback((result: AutoProtectResult) => {
    if (result.skipped_reason && result.applied.length === 0) {
      setAutoProtectNote(result.skipped_reason);
      return;
    }
    const lines = result.applied.map((action) => {
      const prefix = action.success ? "Applied" : "Skipped";
      return `${prefix} ${action.kind}: ${action.message}`;
    });
    setAutoProtectNote(lines.join(" · "));
  }, []);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(PAGE_STORAGE_KEY);
      if (isPageId(saved)) setPage(saved);
    } catch {
      // Keep default page.
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const caps = await invoke<AppCapabilities>("get_app_capabilities");
        let companionShell = caps.companion_shell;
        try {
          if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search);
            if (params.get("companion") === "1") {
              companionShell = true;
            }
          }
        } catch {
          // Ignore URL parse failures.
        }
        if (!cancelled) {
          setCapabilities({ ...caps, companion_shell: companionShell });
        }
      } catch {
        if (!cancelled) {
          setCapabilities({
            companion_shell: false,
            background_monitor_default: true,
            platform: "unknown",
          });
        }
      }

      try {
        const cached = await invoke<HealthReport | null>("get_last_report");
        if (!cancelled && cached) setReport(cached);
      } catch {
        // First launch.
      }

      if (cancelled) return;

      await Promise.all([
        refreshHistory(),
        refreshMonitorStatus(),
        refreshAssist(),
        refreshLocalCaps(),
        refreshMtuAssist(),
        loadConnectConfig(),
        refreshConnect(),
        refreshProtect(),
        refreshAutoProtectLog(),
        refreshTrends(),
        refreshIntegritySettings(),
        refreshBenchmarks(),
        refreshThroughputSettings(),
        loadAppInfo(),
        checkForUpdates(),
      ]);

      if (!cancelled) {
        setBootstrapping(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    loadConnectConfig,
    checkForUpdates,
    loadAppInfo,
    refreshAssist,
    refreshLocalCaps,
    refreshMtuAssist,
    refreshBenchmarks,
    refreshConnect,
    refreshHistory,
    refreshIntegritySettings,
    refreshMonitorStatus,
    refreshProtect,
    refreshAutoProtectLog,
    refreshThroughputSettings,
    refreshTrends,
  ]);

  useEffect(() => {
    const unsubs: Array<() => void> = [];

    void (async () => {
      unsubs.push(
        await listen<AutoProtectResult>("auto-protect-result", (event) => {
          applyAutoProtectResult(event.payload);
          void refreshAssist();
          void refreshLocalCaps();
          void refreshConnect();
          void refreshTrends();
          void refreshAutoProtectLog();
        }),
      );
      unsubs.push(
        await listen("auto-protect-log-updated", () => {
          void refreshAutoProtectLog();
        }),
      );
      unsubs.push(
        await listen<ProtectStatus>("protect-status-updated", (event) => {
          setProtectStatus(event.payload);
          setProtectError(null);
        }),
      );
      unsubs.push(
        await listen<UpdateProgress>("update-progress", (event) => {
          setUpdateProgress(event.payload);
        }),
      );
      unsubs.push(
        await listen<string>("health-check-failed", (event) => {
          setCheckError(event.payload);
        }),
      );
      unsubs.push(
        await listen<HealthReport>("health-report-updated", (event) => {
          setReport(event.payload);
          setCheckError(null);
          void refreshHistory();
          void refreshMonitorStatus();
          void refreshAssist();
          void refreshLocalCaps();
          void refreshMtuAssist();
          void refreshConnect();
          void refreshProtect();
          void refreshTrends();
        }),
      );
    })();

    return () => {
      unsubs.forEach((unsub) => unsub());
    };
  }, [
    applyAutoProtectResult,
    refreshAssist,
    refreshLocalCaps,
    refreshMtuAssist,
    refreshBenchmarks,
    refreshConnect,
    refreshHistory,
    refreshMonitorStatus,
    refreshProtect,
    refreshAutoProtectLog,
    refreshTrends,
  ]);

  return {
    page,
    navigate,
    networkSectionFocus,
    clearNetworkSectionFocus,
    pathPanelFocus,
    clearPathPanelFocus,
    checking,
    report,
    checkError,
    history,
    historyError,
    trends,
    trendsError,
    monitorStatus,
    monitorError,
    dnsRecommendation,
    dnsState,
    dnsSummary,
    dnsError,
    dnsApplying,
    dnsRestoring,
    localCapsState,
    localCapsError,
    localCapsApplying,
    localCapsRestoring,
    mtuAssistState,
    mtuAssistError,
    mtuAssistApplying,
    mtuAssistRestoring,
    localRepairRunning,
    localRepairError,
    integritySettings,
    integritySettingsError,
    integritySettingsSaving,
    benchmarkSnapshots,
    benchmarkError,
    benchmarkSaving,
    throughputSettings,
    throughputResult,
    throughputError,
    throughputRunning,
    throughputSaving,
    proxyComparison,
    proxyComparisonError,
    proxyComparing,
    connectRecommendation,
    connectSummary,
    connectError,
    connectApiBase,
    setConnectApiBase,
    connectSecret,
    setConnectSecret,
    connectSaving,
    connectApplying,
    protectStatus,
    protectError,
    autoProtectNote,
    autoProtectLog,
    autoProtectLogError,
    appVersion,
    updateCheck,
    updateChecking,
    updateInstalling,
    updateProgress,
    updateError,
    bootstrapping,
    capabilities,
    runCheck,
    setMonitorEnabled,
    applyRecommendedDns,
    restoreDns,
    applyLocalCaps,
    restoreLocalCaps,
    applyMtuAssist,
    restoreMtuAssist,
    runLocalRepair,
    saveIntegritySettings,
    saveBenchmark,
    exportDiagnosticBundle,
    explainLocally,
    getAiExplainSettings,
    setAiExplainSettings,
    clearAiExplainKey,
    explainWithCloud,
    getProcessEgressSettings,
    setProcessEgressSettings,
    getAutorunSettings,
    setAutorunSettings,
    getSuspiciousActivitySettings,
    setSuspiciousActivitySettings,
    runScriptRiskScan,
    deleteBenchmark,
    saveThroughputSettings,
    runThroughputTest,
    compareProxyPaths,
    saveConnectConfig,
    applyRecommendedConnect,
    saveProtectSettings,
    handleProtectAction,
    processProtectReview,
    checkForUpdates,
    installUpdate,
    openUpdateRelease,
  };
}

export type CompanionState = ReturnType<typeof useCompanion>;
