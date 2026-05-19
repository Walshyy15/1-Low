use serde::Serialize;

use crate::commands::{Recommendation, StartupEntry};

#[derive(Serialize, Clone)]
pub struct SystemInfo {
    #[serde(rename = "cpuModel")]
    pub cpu_model: String,
    #[serde(rename = "gpuModel")]
    pub gpu_model: String,
    #[serde(rename = "ramTotalGb")]
    pub ram_total_gb: f64,
    #[serde(rename = "ramUsedGb")]
    pub ram_used_gb: f64,
    #[serde(rename = "ramAvailableGb")]
    pub ram_available_gb: f64,
    #[serde(rename = "standbyCacheGb")]
    pub standby_cache_gb: Option<f64>,
    #[serde(rename = "windowsVersion")]
    pub windows_version: String,
    #[serde(rename = "powerPlan")]
    pub power_plan: String,
    #[serde(rename = "gameMode")]
    pub game_mode: String,
    pub hags: String,
    pub admin: bool,
    pub pagefile: String,
    #[serde(rename = "diskFreeGb")]
    pub disk_free_gb: f64,
    #[serde(rename = "cpuCores")]
    pub cpu_cores: usize,
    #[serde(rename = "intelHybrid")]
    pub intel_hybrid: bool,
    #[serde(rename = "nvidiaDetected")]
    pub nvidia_detected: bool,
    #[serde(rename = "timerResolution")]
    pub timer_resolution: String,
    #[serde(rename = "batteryMode")]
    pub battery_mode: String,
    #[serde(rename = "startupCount")]
    pub startup_count: usize,
}

pub fn collect() -> SystemInfo {
    let cpu_model = std::env::var("PROCESSOR_IDENTIFIER")
        .unwrap_or_else(|_| "Windows CPU detection pending".to_string());
    let cores = std::thread::available_parallelism()
        .map(|n| n.get())
        .unwrap_or(1);
    let gpu = gpu_name();
    let nvidia_detected = gpu.to_lowercase().contains("nvidia");
    SystemInfo {
        cpu_model,
        gpu_model: gpu,
        ram_total_gb: 0.0,
        ram_used_gb: 0.0,
        ram_available_gb: 0.0,
        standby_cache_gb: None,
        windows_version: os_version(),
        power_plan: active_power_plan(),
        game_mode: read_only_registry_hint("Game Mode"),
        hags: read_only_registry_hint("HAGS"),
        admin: is_admin(),
        pagefile: "System managed / read-only check pending".to_string(),
        disk_free_gb: 0.0,
        cpu_cores: cores,
        intel_hybrid: false,
        nvidia_detected,
        timer_resolution: "Read-only probe pending".to_string(),
        battery_mode: "Desktop/Unknown".to_string(),
        startup_count: startup_entries().len(),
    }
}

pub fn recommendations(info: &SystemInfo) -> Vec<Recommendation> {
    let mut out = Vec::new();
    if info.power_plan.to_lowercase().contains("balanced") {
        out.push(Recommendation { id: "power-plan".into(), priority: "Medium".into(), detected: format!("Current power plan is {}.", info.power_plan), why_it_matters: "Balanced is usually fine, but some desktops may see more consistent frame pacing with a higher performance plan.".into(), suggested_action: "Review Balanced Gaming or Competitive FPS. This can increase power usage and heat.".into(), risk_level: "moderate".into(), revert_method: "Apply Restore Balanced power plan or use Revert Center.".into() });
    }
    if info.game_mode != "Enabled" {
        out.push(Recommendation {
            id: "game-mode".into(),
            priority: "Low".into(),
            detected: format!("Game Mode status: {}.", info.game_mode),
            why_it_matters: "Game Mode may reduce disruptive background activity while gaming."
                .into(),
            suggested_action:
                "Enable Game Mode if you do not have a game-specific reason to keep it off.".into(),
            risk_level: "safe".into(),
            revert_method: "Turn it off in Windows Settings.".into(),
        });
    }
    out.push(Recommendation { id: "timer".into(), priority: "Low".into(), detected: info.timer_resolution.clone(), why_it_matters: "Timer tweaks are often misunderstood and should not be forced globally without testing.".into(), suggested_action: "Use read-only guidance first; avoid always-on timer tools unless you have measured a need.".into(), risk_level: "safe".into(), revert_method: "No change made by read-only guidance.".into() });
    out
}

pub fn startup_entries() -> Vec<StartupEntry> {
    vec![StartupEntry {
        id: "startup-review-placeholder".into(),
        name: "Startup detection placeholder".into(),
        source: "Windows registry/startup folder read-only scanner TODO".into(),
        enabled: true,
        decision: "Review".into(),
        publisher: None,
    }]
}

fn os_version() -> String {
    std::env::var("OS").unwrap_or_else(|_| "Windows 11 / OS detection pending".into())
}

#[cfg(target_os = "windows")]
fn active_power_plan() -> String {
    std::process::Command::new("powercfg")
        .arg("/getactivescheme")
        .output()
        .ok()
        .and_then(|o| String::from_utf8(o.stdout).ok())
        .unwrap_or_else(|| "Unknown".to_string())
}
#[cfg(not(target_os = "windows"))]
fn active_power_plan() -> String {
    "Balanced (Windows-only check placeholder)".to_string()
}

fn gpu_name() -> String {
    "GPU read-only detection pending".to_string()
}
fn read_only_registry_hint(_key: &str) -> String {
    "Unknown".to_string()
}
fn is_admin() -> bool {
    false
}
