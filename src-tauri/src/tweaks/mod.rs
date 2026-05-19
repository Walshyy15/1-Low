use serde::Serialize;

#[derive(Serialize)]
pub struct TweakResult {
    pub ok: bool,
    pub message: String,
    #[serde(rename = "oldValue")]
    pub old_value: Option<String>,
    #[serde(rename = "newValue")]
    pub new_value: Option<String>,
    #[serde(rename = "revertCommand")]
    pub revert_command: Option<String>,
}

pub fn run(id: &str, action: &str) -> TweakResult {
    match (id, action) {
        ("power-high-performance", "apply") => power_plan_result("High Performance"),
        ("power-balanced", "apply") | ("power-high-performance", "revert") => power_plan_result("Balanced"),
        ("xbox-capture-off", "apply") => safe_recorded("Xbox background capture", "Enabled/unknown", "Disabled requested", "Restore previous GameDVR capture value"),
        ("game-mode-on", "apply") => safe_recorded("Game Mode", "Disabled/unknown", "Enabled requested", "Restore previous Game Mode value"),
        ("temp-files-clean", "apply") => TweakResult { ok: true, message: "Safe temporary file cleanup recorded. TODO: implement vetted Windows temp cleanup with exclusions.".into(), old_value: Some("Temporary files present".into()), new_value: Some("Cleanup requested".to_string()), revert_command: Some("No persistent setting changed; deleted temp files are not restored.".into()) },
        _ => TweakResult { ok: false, message: "This tweak is manual, read-only, or advanced locked in the MVP.".into(), old_value: None, new_value: None, revert_command: None },
    }
}

fn power_plan_result(target: &str) -> TweakResult {
    // TODO: On Windows, enumerate schemes with powercfg, save the exact active GUID, then switch only after confirmation.
    TweakResult { ok: true, message: format!("Power plan change to {target} recorded. Windows command implementation is intentionally conservative in MVP."), old_value: Some("Previous active power scheme GUID (TODO capture on Windows)".into()), new_value: Some(target.into()), revert_command: Some("powercfg /setactive <previous-guid>".into()) }
}

fn safe_recorded(name: &str, old: &str, new: &str, revert: &str) -> TweakResult {
    TweakResult {
        ok: true,
        message: format!("{name} change recorded with backup placeholder."),
        old_value: Some(old.into()),
        new_value: Some(new.into()),
        revert_command: Some(revert.into()),
    }
}
