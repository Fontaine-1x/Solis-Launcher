import { useEffect, useState } from "react";
import { listen } from "@tauri-apps/api/event";
import { openUrl } from "@tauri-apps/plugin-opener";
import { jwtDecode } from "jwt-decode";
import { signInUrl } from "@/api/endpoints";
import config from "@/config";
import useSession from "@/stores/session";

const parseToken = (url: string) => url.slice(`${config.scheme}://`.length).replace(/\/$/, "");

export const useSignIn = () => {
  const [waiting, setWaiting] = useState(false);
  const signIn = useSession((state) => state.signIn);

  useEffect(() => {
    if (!waiting) return;

    const listener = listen<string>("deep-link", ({ payload }) => {
      try {
        const token = parseToken(payload);
        signIn(jwtDecode<{ username: string }>(token).username, token);
      } catch (error) {
        console.error(error);
        setWaiting(false);
      }
    });

    return () => {
      listener.then((unlisten) => unlisten());
    };
  }, [signIn, waiting]);

  const start = async () => {
    setWaiting(true);
    try {
      await openUrl(signInUrl);
    } catch (error) {
      console.error(error);
      setWaiting(false);
    }
  };

  return { waiting, start };
};
