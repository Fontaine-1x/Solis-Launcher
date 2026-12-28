import { invoke } from "@tauri-apps/api/core";
import { open } from "@tauri-apps/plugin-dialog";
import config from "@/config";

export interface Build {
  path: string;
  version: string;
  changelist: string;
}

export const importBuild = async (): Promise<Build | null> => {
  const path = await open({ directory: true });
  if (!path) return null;

  const build = await invoke<Build>("detect_build", { path });
  if (build.version !== config.game.version) {
    throw new Error(
      `Only ${config.game.version} builds are supported, this one is ${build.version}.`,
    );
  }
  return build;
};

export const launchGame = (path: string, login: string, password: string) =>
  invoke<void>("launch_game", { path, login, password });

export const closeGame = () => invoke<void>("close_game");

export const getRunningBuild = () => invoke<string | null>("running_game");
