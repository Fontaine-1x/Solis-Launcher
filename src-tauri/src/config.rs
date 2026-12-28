use std::sync::LazyLock;

use serde::Deserialize;

pub static CONFIG: LazyLock<Config> = LazyLock::new(|| {
    serde_json::from_str(include_str!("../../launcher.config.json"))
        .expect("launcher.config.json is invalid")
});

#[derive(Deserialize)]
pub struct Config {
    pub name: String,
    pub scheme: String,
    pub game: Game,
    pub links: Links,
    pub updates: Updates,
    pub presence: Presence,
}

#[derive(Deserialize)]
pub struct Game {
    pub arguments: Vec<String>,
}

#[derive(Deserialize)]
pub struct Links {
    pub discord: String,
}

#[derive(Deserialize)]
pub struct Updates {
    pub manifest: String,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Presence {
    pub client_id: String,
    pub image: String,
}
