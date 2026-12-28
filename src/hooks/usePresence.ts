import { useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { cosmeticIcon } from "@/api/endpoints";
import useSession from "@/stores/session";
import { useHeartbeat } from "./queries";

export const usePresence = () => {
  const username = useSession((state) => state.username);
  const { data } = useHeartbeat();

  useEffect(() => {
    const status = {
      username: username || null,
      skin: username && data?.skin ? cosmeticIcon(data.skin) : null,
      matchInfo: (username && data?.match) || null,
    };
    invoke("update_presence", { status }).catch(console.error);
  }, [username, data]);
};
