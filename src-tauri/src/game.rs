use std::fs;
use std::path::{Path, PathBuf};
use std::process::{Child, Command};
use std::sync::Mutex;

use serde::Serialize;
use tauri::State;

use crate::config::CONFIG;

const EXECUTABLE: &str = "FortniteGame/Binaries/Win64/FortniteClient-Win64-Shipping.exe";
const RELEASE_PREFIX: &str = "++Fortnite+Release-";
const RELEASE_MAX_LENGTH: usize = 64;

#[derive(Default)]
pub struct Game(Mutex<Option<Running>>);

struct Running {
    path: String,
    process: Child,
}

#[derive(Debug, PartialEq, Serialize)]
pub struct Build {
    path: String,
    version: String,
    changelist: String,
}

fn executable(build: &str) -> Result<PathBuf, String> {
    let executable = Path::new(build).join(EXECUTABLE);
    if executable.is_file() {
        Ok(executable)
    } else {
        Err("No Fortnite build was found in this folder.".into())
    }
}

fn find_release(binary: &[u8]) -> Option<(String, String)> {
    let prefix: Vec<u8> = RELEASE_PREFIX
        .encode_utf16()
        .flat_map(u16::to_le_bytes)
        .collect();

    binary
        .windows(prefix.len())
        .enumerate()
        .filter(|(_, window)| *window == prefix)
        .find_map(|(offset, _)| {
            let units: Vec<u16> = binary[offset + prefix.len()..]
                .as_chunks::<2>()
                .0
                .iter()
                .map(|pair| u16::from_le_bytes(*pair))
                .take(RELEASE_MAX_LENGTH)
                .take_while(|unit| *unit != 0)
                .collect();
            let release = String::from_utf16_lossy(&units);
            let (version, rest) = release.split_once("-CL-")?;
            let changelist: String = rest.chars().take_while(char::is_ascii_digit).collect();

            Some((version.to_string(), changelist))
        })
}

#[tauri::command(async)]
pub fn detect_build(path: String) -> Result<Build, String> {
    let binary = fs::read(executable(&path)?)
        .map_err(|error| format!("Could not read the build: {error}"))?;
    let (version, changelist) =
        find_release(&binary).ok_or("Could not detect the version of this build.")?;

    Ok(Build {
        path,
        version,
        changelist,
    })
}

#[tauri::command(async)]
pub fn launch_game(
    game: State<Game>,
    path: String,
    login: String,
    password: String,
) -> Result<(), String> {
    let mut running = game.0.lock().unwrap();
    if is_running(&mut running) {
        return Err("The game is already running.".into());
    }

    let executable = executable(&path)?;
    let process = Command::new(&executable)
        .current_dir(executable.parent().unwrap_or(Path::new(&path)))
        .args(&CONFIG.game.arguments)
        .arg(format!("-AUTH_LOGIN={login}"))
        .arg(format!("-AUTH_PASSWORD={password}"))
        .spawn()
        .map_err(|error| format!("Could not start the game: {error}"))?;

    *running = Some(Running { path, process });
    Ok(())
}

#[tauri::command(async)]
pub fn close_game(game: State<Game>) -> Result<(), String> {
    let Some(mut running) = game.0.lock().unwrap().take() else {
        return Ok(());
    };

    running
        .process
        .kill()
        .and_then(|_| running.process.wait())
        .map(drop)
        .map_err(|error| format!("Could not close the game: {error}"))
}

#[tauri::command]
pub fn running_game(game: State<Game>) -> Option<String> {
    let mut running = game.0.lock().unwrap();
    if !is_running(&mut running) {
        *running = None;
    }

    running.as_ref().map(|running| running.path.clone())
}

fn is_running(running: &mut Option<Running>) -> bool {
    running
        .as_mut()
        .is_some_and(|running| matches!(running.process.try_wait(), Ok(None)))
}

#[cfg(test)]
mod tests {
    use super::find_release;

    fn encode(text: &str) -> Vec<u8> {
        text.encode_utf16().flat_map(u16::to_le_bytes).collect()
    }

    #[test]
    fn reads_the_release_from_a_binary() {
        let mut binary = vec![1, 2, 3];
        binary.extend(encode("++Fortnite+Release-12.41-CL-12905909-Windows\0"));

        assert_eq!(
            find_release(&binary),
            Some(("12.41".into(), "12905909".into()))
        );
    }

    #[test]
    fn ignores_binaries_without_a_release() {
        assert_eq!(find_release(&encode("++Fortnite+Release-Live\0")), None);
        assert_eq!(find_release(&[0; 128]), None);
    }
}
