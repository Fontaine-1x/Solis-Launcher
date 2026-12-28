#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod config;
mod game;
mod presence;
mod update;

use tauri::{Emitter, Manager};
use tauri_plugin_deep_link::DeepLinkExt;

use config::CONFIG;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, args, _| {
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.unminimize();
                let _ = window.set_focus();
            }

            let prefix = format!("{}://", CONFIG.scheme);
            if let Some(url) = args.iter().find(|arg| arg.starts_with(&prefix)) {
                let _ = app.emit("deep-link", url);
            }
        }))
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .manage(game::Game::default())
        .manage(presence::start())
        .setup(|app| {
            app.deep_link().register(&CONFIG.scheme)?;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            game::detect_build,
            game::launch_game,
            game::close_game,
            game::running_game,
            presence::update_presence,
            update::check_update,
        ])
        .run(tauri::generate_context!())
        .expect("failed to start the launcher");
}
