use tauri::Manager;

mod config;
mod enums;
mod repositories;
mod commands;
mod state;

pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            // Initialize app state here
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            // Add command handlers here
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

