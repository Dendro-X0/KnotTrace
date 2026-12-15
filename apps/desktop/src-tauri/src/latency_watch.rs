use network_core::{detect_environment, run_latency_watch_tick as core_run_latency_watch_tick, LatencyWatchTick};

#[tauri::command]
pub async fn run_latency_watch_tick() -> Result<LatencyWatchTick, String> {
    let environment = detect_environment()?;
    Ok(core_run_latency_watch_tick(&environment).await)
}
