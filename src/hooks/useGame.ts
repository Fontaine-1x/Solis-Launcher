import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createLaunchCredentials } from "@/api/endpoints";
import { closeGame, getRunningBuild, importBuild, launchGame, type Build } from "@/lib/game";
import useLibrary from "@/stores/library";

const POLL_INTERVAL = 1_500;

export const launchKey = ["launch"];
const runningKey = ["running"];

export const useRunningBuild = () =>
  useQuery({
    queryKey: runningKey,
    queryFn: getRunningBuild,
    refetchInterval: POLL_INTERVAL,
  }).data ?? null;

export const useImportBuild = () => {
  const add = useLibrary((state) => state.add);

  return useMutation({
    mutationFn: importBuild,
    onSuccess: (build) => {
      if (build) add(build);
    },
  });
};

export const useLaunchGame = () => {
  const queries = useQueryClient();

  return useMutation({
    mutationKey: launchKey,
    mutationFn: async (build: Build) => {
      const { login, password } = await createLaunchCredentials();
      await launchGame(build.path, login, password);
    },
    onSettled: () => queries.invalidateQueries({ queryKey: runningKey }),
  });
};

export const useCloseGame = () => {
  const queries = useQueryClient();

  return useMutation({
    mutationFn: closeGame,
    onSettled: () => queries.invalidateQueries({ queryKey: runningKey }),
  });
};
