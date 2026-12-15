//! Bounded live latency watch — single-tick TCP/DNS samples for Advanced Network.
//!
//! Not ICMP ping. Not a background farm. UI drives Start/Stop with a sample cap.

use crate::probe::{measure_tcp_latency, probe_dns_resolver};
use crate::types::EnvironmentSnapshot;
use chrono::Utc;
use serde::{Deserialize, Serialize};
use std::time::Instant;

const WATCH_ATTEMPTS: usize = 1;
const INTERNET_HOST: &str = "1.1.1.1";
const INTERNET_PORT: u16 = 443;
const DNS_QUERY: &str = "example.com";

/// UI retention / auto-stop default (≈2 min at 2s interval).
pub const LATENCY_WATCH_MAX_SAMPLES: usize = 60;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct LatencyWatchTick {
    pub at: String,
    pub gateway_ms: Option<f64>,
    pub internet_ms: Option<f64>,
    pub dns_ms: Option<f64>,
    pub duration_ms: u64,
    pub notes: Vec<String>,
}

/// One live-watch sample: gateway + internet + first DNS, one attempt each.
pub async fn run_latency_watch_tick(environment: &EnvironmentSnapshot) -> LatencyWatchTick {
    let started = Instant::now();
    let mut notes = Vec::new();

    let gateway_ms = if let Some(gateway_ip) = environment.default_gateway.as_deref() {
        match measure_tcp_latency(gateway_ip, 80, WATCH_ATTEMPTS).await {
            Ok(sample) => Some(sample.avg_ms),
            Err(_) => measure_tcp_latency(gateway_ip, 53, WATCH_ATTEMPTS)
                .await
                .ok()
                .map(|sample| sample.avg_ms),
        }
    } else {
        notes.push("No default gateway detected.".to_string());
        None
    };

    let internet_ms = match measure_tcp_latency(INTERNET_HOST, INTERNET_PORT, WATCH_ATTEMPTS).await
    {
        Ok(sample) => Some(sample.avg_ms),
        Err(_) => {
            notes.push(
                "Direct TCP to 1.1.1.1:443 failed (live watch does not sample proxy paths)."
                    .to_string(),
            );
            None
        }
    };

    let resolver = environment
        .dns_servers
        .first()
        .map(|server| server.address.as_str())
        .unwrap_or("system");
    if environment.dns_servers.is_empty() {
        notes.push("No DNS servers listed; using system resolver.".to_string());
    }

    let dns_probe = probe_dns_resolver(resolver, DNS_QUERY).await;
    let dns_ms = if dns_probe.success {
        Some(dns_probe.latency_ms)
    } else {
        notes.push(format!("DNS sample via {resolver} failed."));
        None
    };

    LatencyWatchTick {
        at: Utc::now().to_rfc3339(),
        gateway_ms,
        internet_ms,
        dns_ms,
        duration_ms: started.elapsed().as_millis() as u64,
        notes,
    }
}

/// Keep the newest `max` samples (FIFO trim from the front).
pub fn retain_latency_watch_samples<T>(mut samples: Vec<T>, max: usize) -> Vec<T> {
    if max == 0 {
        return Vec::new();
    }
    if samples.len() > max {
        let excess = samples.len() - max;
        samples.drain(0..excess);
    }
    samples
}

/// Soft Path Truth tips from a stopped sample window (not a health grade).
pub fn latency_watch_soft_tips(samples: &[LatencyWatchTick]) -> Vec<&'static str> {
    if samples.is_empty() {
        return Vec::new();
    }

    let mut tips = Vec::new();
    let recent = if samples.len() > 8 {
        &samples[samples.len() - 8..]
    } else {
        samples
    };

    let gateway_vals: Vec<f64> = recent.iter().filter_map(|s| s.gateway_ms).collect();
    let internet_vals: Vec<f64> = recent.iter().filter_map(|s| s.internet_ms).collect();
    let dns_vals: Vec<f64> = recent.iter().filter_map(|s| s.dns_ms).collect();

    if let (Some(g_max), Some(g_min)) = (
        gateway_vals.iter().copied().reduce(f64::max),
        gateway_vals.iter().copied().reduce(f64::min),
    ) {
        if g_max - g_min >= 40.0 || g_max >= 80.0 {
            tips.push(
                "Gateway samples spike — check Wi‑Fi/cable locally, then run a full Network check.",
            );
        }
    }

    if let (Some(i_med), Some(g_med)) = (median(&internet_vals), median(&gateway_vals)) {
        if i_med >= 120.0 && g_med < 40.0 {
            tips.push(
                "Internet sample is high while gateway looks calm — upstream or tunnel; open Connect or Path evidence.",
            );
        }
    }

    if let Some(d_med) = median(&dns_vals) {
        if d_med >= 80.0 {
            tips.push("DNS samples look slow — review DNS Assist / integrity before chasing Mbps.");
        }
    }

    if tips.is_empty() && samples.len() >= 5 {
        tips.push("Samples look steady here — use a full health check if something still feels off.");
    }

    tips.truncate(2);
    tips
}

fn median(values: &[f64]) -> Option<f64> {
    if values.is_empty() {
        return None;
    }
    let mut sorted = values.to_vec();
    sorted.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
    let mid = sorted.len() / 2;
    if sorted.len() % 2 == 0 {
        Some((sorted[mid - 1] + sorted[mid]) / 2.0)
    } else {
        Some(sorted[mid])
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::types::{default_tor_status, DnsServer, EnvironmentSnapshot, ProxySettings};

    fn empty_env() -> EnvironmentSnapshot {
        EnvironmentSnapshot {
            hostname: "test".into(),
            interfaces: vec![],
            dns_servers: vec![],
            proxy: ProxySettings {
                enabled: false,
                server: None,
                source: "none".into(),
            },
            tags: vec![],
            default_gateway: None,
            active_interface: None,
            tor: default_tor_status(),
        }
    }

    #[test]
    fn retain_keeps_newest_window() {
        let kept = retain_latency_watch_samples(vec![1, 2, 3, 4, 5], 3);
        assert_eq!(kept, vec![3, 4, 5]);
        assert!(retain_latency_watch_samples(vec![1, 2], 5).len() == 2);
        assert!(retain_latency_watch_samples(vec![1, 2, 3], 0).is_empty());
    }

    #[test]
    fn soft_tips_empty_without_samples() {
        assert!(latency_watch_soft_tips(&[]).is_empty());
    }

    #[test]
    fn soft_tips_flag_gateway_spikes() {
        let samples: Vec<LatencyWatchTick> = (0..6)
            .map(|i| LatencyWatchTick {
                at: format!("t{i}"),
                gateway_ms: Some(if i == 5 { 120.0 } else { 12.0 }),
                internet_ms: Some(30.0),
                dns_ms: Some(20.0),
                duration_ms: 50,
                notes: vec![],
            })
            .collect();
        let tips = latency_watch_soft_tips(&samples);
        assert!(tips.iter().any(|t| t.contains("Gateway")));
    }

    #[tokio::test]
    async fn tick_notes_missing_gateway_without_panic() {
        let mut env = empty_env();
        env.dns_servers.push(DnsServer {
            address: "127.0.0.1".into(),
        });
        // Will attempt DNS to 127.0.0.1 — may fail; must still shape a tick.
        let tick = run_latency_watch_tick(&env).await;
        assert!(tick.notes.iter().any(|n| n.contains("gateway")));
        assert!(tick.gateway_ms.is_none());
        assert!(!tick.at.is_empty());
    }
}
