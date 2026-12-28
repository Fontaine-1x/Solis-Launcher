use std::time::Duration;

use semver::Version;
use serde::{Deserialize, Serialize};
use tauri::AppHandle;

use crate::config::CONFIG;

const TIMEOUT: Duration = Duration::from_secs(10);

#[derive(Deserialize)]
struct Release {
    version: Version,
    url: String,
}

#[derive(Serialize)]
pub struct Update {
    current: String,
    latest: String,
    url: String,
}

#[tauri::command]
pub async fn check_update(app: AppHandle) -> Result<Option<Update>, String> {
    if CONFIG.updates.manifest.is_empty() {
        return Ok(None);
    }

    let release = fetch_release().await.map_err(|error| error.to_string())?;
    let current = &app.package_info().version;
    if release.version <= *current || !release.url.starts_with("https://") {
        return Ok(None);
    }

    Ok(Some(Update {
        current: current.to_string(),
        latest: release.version.to_string(),
        url: release.url,
    }))
}

async fn fetch_release() -> reqwest::Result<Release> {
    reqwest::Client::builder()
        .timeout(TIMEOUT)
        .build()?
        .get(&CONFIG.updates.manifest)
        .header("Cache-Control", "no-cache")
        .send()
        .await?
        .error_for_status()?
        .json()
        .await
}
