const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export const formatPlaytime = (seconds: number) => {
  const hours = Math.floor(seconds / HOUR);
  const minutes = Math.floor((seconds % HOUR) / MINUTE);
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
};

export const formatTimeSince = (date: string, now: number) => {
  const seconds = Math.max(0, Math.floor((now - new Date(date).getTime()) / 1000));

  if (seconds < MINUTE) return `${seconds}s`;
  if (seconds < HOUR) return `${Math.floor(seconds / MINUTE)}m`;
  if (seconds < DAY) return `${Math.floor(seconds / HOUR)}h`;
  return `${Math.floor(seconds / DAY)}d`;
};

export const formatCountdown = (milliseconds: number) =>
  new Date(milliseconds).toISOString().slice(11, 19);

export const formatSeason = (version: string) => {
  const season = parseInt(version);

  if (season >= 1 && season <= 10) return `Chapter 1 Season ${season}`;
  if (season >= 11 && season <= 18) return `Chapter 2 Season ${season - 10}`;
  return `Fortnite ${version}`;
};
