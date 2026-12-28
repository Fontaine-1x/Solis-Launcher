export interface User {
  accountId: string;
  username: string;
  avatar: string | null;
  skin: string | null;
  level: number;
  hype: number;
  vbucks: number;
}

export interface Stats {
  kills: number;
  wins: number;
  matches: number;
  playtimeSeconds: number;
}

export interface Friend {
  username: string;
  avatar: string | null;
  status: "game" | "launcher" | "offline";
  lastOnline: string | null;
}

export type LeaderboardSort = "hype" | "kills" | "wins";

export interface LeaderboardEntry extends Record<LeaderboardSort, number> {
  rank: number;
  username: string;
  avatar: string | null;
}

export interface NewsPost {
  id: string;
  title: string;
  author: string;
  description: string;
  body: string | null;
  image: string | null;
  category: "news" | "season";
  action: "discord" | "donate" | "play" | null;
}

export interface LaunchCredentials {
  login: string;
  password: string;
}

export interface Presence {
  skin: string | null;
  match: {
    details: string;
    mode: string | null;
    partySize: number;
    partyMax: number;
    since: number;
  } | null;
}

export interface CatalogEntry {
  offerId: string;
  prices: { finalPrice: number; saleExpiration: string }[];
  itemGrants: { templateId: string }[];
}

export interface Storefront {
  storefronts: { name: string; catalogEntries: CatalogEntry[] }[];
}

export interface Cosmetic {
  id: string;
  name: string;
  rarity: { value: string };
  images: { icon: string | null; featured: string | null };
}
