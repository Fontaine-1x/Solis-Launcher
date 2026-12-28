import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SettingsState {
  theme: string;
  setTheme: (theme: string) => void;
}

const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: "solis",
      setTheme: (theme) => set({ theme }),
    }),
    { name: "settings" },
  ),
);

export default useSettings;
