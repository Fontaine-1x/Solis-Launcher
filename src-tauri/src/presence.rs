use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, SystemTime, UNIX_EPOCH};

use discord_rich_presence::activity::{Activity, Assets, Button, Party, Timestamps};
use discord_rich_presence::{DiscordIpc, DiscordIpcClient};
use serde::Deserialize;
use tauri::State;

use crate::config::CONFIG;

const UPDATE_INTERVAL: Duration = Duration::from_secs(5);
const RECONNECT_INTERVAL: Duration = Duration::from_secs(15);

type Error = Box<dyn std::error::Error>;

#[derive(Default)]
pub struct Presence(Arc<Mutex<Status>>);

#[derive(Clone, Default, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Status {
    username: Option<String>,
    skin: Option<String>,
    match_info: Option<Match>,
}

#[derive(Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Match {
    details: String,
    mode: Option<String>,
    party_size: i32,
    party_max: i32,
    since: i64,
}

pub fn start() -> Presence {
    let presence = Presence::default();
    if CONFIG.presence.client_id.is_empty() {
        return presence;
    }

    let status = Arc::clone(&presence.0);
    let started = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_or(0, |time| time.as_secs() as i64);

    thread::spawn(move || loop {
        let _ = connect(&status, started);
        thread::sleep(RECONNECT_INTERVAL);
    });

    presence
}

fn connect(status: &Mutex<Status>, started: i64) -> Result<(), Error> {
    let mut client = DiscordIpcClient::new(&CONFIG.presence.client_id)?;
    client.connect()?;

    loop {
        let current = status.lock().unwrap().clone();
        client.set_activity(activity(&current, started))?;
        thread::sleep(UPDATE_INTERVAL);
    }
}

fn activity(status: &Status, started: i64) -> Activity<'_> {
    let mut assets = Assets::new()
        .large_image(&CONFIG.presence.image)
        .large_text(&CONFIG.name);
    if let (Some(skin), Some(username)) = (&status.skin, &status.username) {
        assets = assets.small_image(skin).small_text(username);
    }

    let activity = Activity::new()
        .assets(assets)
        .buttons(vec![Button::new("Join Discord", &CONFIG.links.discord)]);

    let Some(current) = &status.match_info else {
        let details = if status.username.is_some() {
            "In the launcher"
        } else {
            "Not signed in"
        };
        return activity
            .details(details)
            .timestamps(Timestamps::new().start(started));
    };

    let mut activity = activity
        .details(&current.details)
        .timestamps(Timestamps::new().start(current.since));
    if let Some(mode) = &current.mode {
        activity = activity.state(mode);
    }
    if current.party_size > 0 {
        let size = [
            current.party_size,
            current.party_max.max(current.party_size),
        ];
        activity = activity.party(Party::new().size(size));
    }
    activity
}

#[tauri::command]
pub fn update_presence(presence: State<Presence>, status: Status) {
    *presence.0.lock().unwrap() = status;
}
