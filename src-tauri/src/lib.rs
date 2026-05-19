mod commands;
mod logging;
mod system_info;
mod tweaks;

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::get_system_info,
            commands::analyze_system,
            commands::get_startup_entries,
            commands::run_tweak,
        ])
        .run(tauri::generate_context!())
        .expect("error while running 1% Low");
}
