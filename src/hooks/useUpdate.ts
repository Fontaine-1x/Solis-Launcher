import { useQuery } from "@tanstack/react-query";
import { invoke } from "@tauri-apps/api/core";

export interface Update {
  current: string;
  latest: string;
  url: string;
}

const CHECK_INTERVAL = 10 * 60_000;

export const useUpdate = () =>
  useQuery({
    queryKey: ["update"],
    queryFn: () => invoke<Update | null>("check_update"),
    refetchInterval: CHECK_INTERVAL,
  }).data ?? null;
