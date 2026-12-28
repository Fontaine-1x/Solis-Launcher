import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Build } from "@/lib/game";

interface LibraryState {
  builds: Build[];
  add: (build: Build) => void;
  remove: (path: string) => void;
}

const useLibrary = create<LibraryState>()(
  persist(
    (set) => ({
      builds: [],
      add: (build) =>
        set(({ builds }) => ({
          builds: [...builds.filter((entry) => entry.path !== build.path), build],
        })),
      remove: (path) =>
        set(({ builds }) => ({ builds: builds.filter((entry) => entry.path !== path) })),
    }),
    { name: "library" },
  ),
);

export default useLibrary;
