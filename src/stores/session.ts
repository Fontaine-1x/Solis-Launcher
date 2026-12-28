import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SessionState {
  username: string;
  token: string;
  signIn: (username: string, token: string) => void;
  signOut: () => void;
  rename: (username: string) => void;
}

const signedOut = { username: "", token: "" };

const useSession = create<SessionState>()(
  persist(
    (set) => ({
      ...signedOut,
      signIn: (username, token) => set({ username, token }),
      signOut: () => set(signedOut),
      rename: (username) => set({ username }),
    }),
    { name: "session" },
  ),
);

export default useSession;
