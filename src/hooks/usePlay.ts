import { useNavigate } from "react-router";
import useLibrary from "@/stores/library";
import { useCloseGame, useLaunchGame, useRunningBuild } from "./useGame";

export const usePlay = () => {
  const navigate = useNavigate();
  const build = useLibrary((state) => state.builds[0]);
  const running = useRunningBuild() !== null;
  const launch = useLaunchGame();
  const close = useCloseGame();

  const toggle = () => {
    if (running) close.mutate();
    else if (build) launch.mutate(build);
    else navigate("/library");
  };

  return {
    running,
    busy: launch.isPending || close.isPending,
    error: launch.error ?? close.error,
    toggle,
    reset: () => {
      launch.reset();
      close.reset();
    },
  };
};

export type Play = ReturnType<typeof usePlay>;
