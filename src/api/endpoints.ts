import axios from "axios";
import config from "@/config";
import client from "./client";
import type {
  Cosmetic,
  Friend,
  LaunchCredentials,
  LeaderboardEntry,
  LeaderboardSort,
  NewsPost,
  Presence,
  Stats,
  Storefront,
  User,
} from "./types";

const COSMETICS_URL = "https://fortnite-api.com";

export const signInUrl = `${config.api}/api/launcher/auth/discord`;

const get = async <T>(path: string): Promise<T> => (await client.get<T>(path)).data;

const user = (username: string) => `/api/launcher/users/${encodeURIComponent(username)}`;

export const getUser = (username: string) => get<User>(user(username));

export const getStats = (username: string) => get<Stats>(`${user(username)}/stats`);

export const getFriends = (username: string) => get<Friend[]>(`${user(username)}/friends`);

export const getLeaderboard = (sort: LeaderboardSort) =>
  get<LeaderboardEntry[]>(`/api/launcher/leaderboard/${sort}`);

export const getNews = () => get<NewsPost[]>("/api/launcher/news");

export const getOnlineCount = async () =>
  (await get<{ online: number }>("/api/launcher/online")).online;

export const getStorefront = () => get<Storefront>("/fortnite/api/storefront/v2/catalog");

export const sendHeartbeat = async () =>
  (await client.post<Presence>("/api/launcher/presence")).data;

export const createLaunchCredentials = async () =>
  (await client.post<LaunchCredentials>("/api/launcher/launch")).data;

export const changeUsername = async (username: string) =>
  (await client.patch<{ username: string }>("/api/launcher/username", { username })).data;

export const isApiReachable = async (timeout: number) => {
  try {
    await client.get("/api/launcher/online", { timeout });
    return true;
  } catch (error) {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined;
    return status !== undefined && status < 500;
  }
};

export const getCosmetic = async (templateId: string) => {
  const id = templateId.split(":").pop();
  const { data } = await axios.get<{ data: Cosmetic }>(`${COSMETICS_URL}/v2/cosmetics/br/${id}`);
  return data.data;
};

export const cosmeticIcon = (templateId: string) =>
  `${COSMETICS_URL}/images/cosmetics/br/${templateId.split(":").pop()?.toLowerCase()}/icon.png`;
