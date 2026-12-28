import {
  keepPreviousData,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";
import * as api from "@/api/endpoints";
import type { LeaderboardSort } from "@/api/types";
import useSession from "@/stores/session";

const HEARTBEAT_INTERVAL = 15_000;
const ONLINE_INTERVAL = 10_000;

export const isNotFound = (error: unknown) =>
  axios.isAxiosError(error) && error.response?.status === 404;

export const useUser = () => {
  const username = useSession((state) => state.username);

  return useQuery({
    queryKey: ["user", username],
    queryFn: () => api.getUser(username),
    enabled: !!username,
    retry: (failures, error) => !isNotFound(error) && failures < 3,
  });
};

export const useStats = () => {
  const username = useSession((state) => state.username);

  return useQuery({
    queryKey: ["stats", username],
    queryFn: () => api.getStats(username),
    enabled: !!username,
  });
};

export const useFriends = () => {
  const username = useSession((state) => state.username);

  return useQuery({
    queryKey: ["friends", username],
    queryFn: () => api.getFriends(username),
    enabled: !!username,
    refetchInterval: HEARTBEAT_INTERVAL,
    select: (friends) =>
      friends.toSorted((a, b) => Number(a.status === "offline") - Number(b.status === "offline")),
  });
};

export const useHeartbeat = () => {
  const username = useSession((state) => state.username);

  return useQuery({
    queryKey: ["heartbeat", username],
    queryFn: api.sendHeartbeat,
    enabled: !!username,
    refetchInterval: HEARTBEAT_INTERVAL,
  });
};

export const useLeaderboard = (sort: LeaderboardSort) =>
  useQuery({
    queryKey: ["leaderboard", sort],
    queryFn: () => api.getLeaderboard(sort),
    placeholderData: keepPreviousData,
  });

export const useNews = () => useQuery({ queryKey: ["news"], queryFn: api.getNews });

export const useOnlineCount = () =>
  useQuery({
    queryKey: ["online"],
    queryFn: api.getOnlineCount,
    refetchInterval: ONLINE_INTERVAL,
  });

export const useStorefront = () =>
  useQuery({ queryKey: ["storefront"], queryFn: api.getStorefront });

export const useCosmetics = (templateIds: string[]) =>
  useQueries({
    queries: templateIds.map((templateId) => ({
      queryKey: ["cosmetic", templateId],
      queryFn: () => api.getCosmetic(templateId),
      staleTime: Infinity,
      retry: false,
    })),
  });

export const useChangeUsername = () => {
  const queries = useQueryClient();
  const rename = useSession((state) => state.rename);

  return useMutation({
    mutationFn: api.changeUsername,
    onSuccess: ({ username }) => {
      rename(username);
      queries.invalidateQueries({ queryKey: ["user"] });
    },
  });
};
