use serde::Serialize;

use crate::system_info::{self, SystemInfo};
use crate::tweaks::{self, TweakResult};

#[derive(Serialize)]
pub struct Recommendation {
    pub id: String,
    #[serde(rename = "priority")]
    pub priority: String,
    pub detected: String,
    #[serde(rename = "whyItMatters")]
    pub why_it_matters: String,
    #[serde(rename = "suggestedAction")]
    pub suggested_action: String,
    #[serde(rename = "riskLevel")]
    pub risk_level: String,
    #[serde(rename = "revertMethod")]
    pub revert_method: String,
}

#[derive(Serialize)]
pub struct StartupEntry {
    pub id: String,
    pub name: String,
    pub source: String,
    pub enabled: bool,
    pub decision: String,
    pub publisher: Option<String>,
}

#[tauri::command]
pub fn get_system_info() -> SystemInfo {
    system_info::collect()
}

#[tauri::command]
pub fn analyze_system() -> Vec<Recommendation> {
    let info = system_info::collect();
    system_info::recommendations(&info)
}

#[tauri::command]
pub fn get_startup_entries() -> Vec<StartupEntry> {
    system_info::startup_entries()
}

#[tauri::command]
pub fn run_tweak(id: String, action: String) -> TweakResult {
    tweaks::run(&id, &action)
}
