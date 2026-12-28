import { useState } from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import type { LeaderboardEntry, LeaderboardSort } from "@/api/types";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Page from "@/components/ui/Page";
import config from "@/config";
import { useLeaderboard, useStats, useUser } from "@/hooks/queries";
import useSession from "@/stores/session";

const PAGE_SIZE = 5;
const columns: LeaderboardSort[] = ["hype", "kills", "wins"];
const cell = "flex w-20 items-center justify-center self-stretch border-l border-white/25";
const medals: Record<number, string> = {
  1: "text-[#ffd54a]",
  2: "text-[#d5dee6]",
  3: "text-[#e0975a]",
};

type PlayerRowProps = Omit<LeaderboardEntry, "rank"> & { rank?: number; highlighted?: boolean };

const PlayerRow = ({ rank, username, avatar, highlighted, ...stats }: PlayerRowProps) => (
  <div className={`card flex h-14 items-center pl-3 ${highlighted ? "bg-raised/60" : ""}`}>
    <Avatar src={avatar} className="mr-3 size-10 rounded-md" />
    <div className="min-w-0 flex-1">
      <p className="truncate font-semibold">{username}</p>
      <p className={`text-xs font-bold ${medals[rank ?? 0] ?? "text-white/70"}`}>
        {rank ? `#${rank}` : "Unranked"}
      </p>
    </div>
    {columns.map((column) => (
      <span key={column} className={`${cell} font-bold`}>
        {stats[column].toLocaleString()}
      </span>
    ))}
  </div>
);

const LeaderboardPage = () => {
  const [sort, setSort] = useState<LeaderboardSort>("hype");
  const [page, setPage] = useState(0);
  const { data: players = [] } = useLeaderboard(sort);
  const { data: user } = useUser();
  const { data: stats } = useStats();
  const username = useSession((state) => state.username);

  const own = players.find((player) => player.username === username);
  const pageCount = Math.max(1, Math.ceil(players.length / PAGE_SIZE));

  return (
    <Page
      title="Leaderboard"
      description={`The top players on ${config.name}.`}
      actions={
        <div className="card flex gap-1 p-1">
          {columns.map((column) => (
            <button
              key={column}
              aria-pressed={column === sort}
              className={`h-7 rounded px-3 text-sm font-bold capitalize transition-colors ${column === sort ? "bg-bright/60" : "text-white/60 hover:text-white"}`}
              onClick={() => {
                setSort(column);
                setPage(0);
              }}
            >
              {column}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex flex-col gap-1.5">
        <div className="card flex h-8 items-center pl-3 text-sm font-bold uppercase">
          <span className="flex-1 text-white/60">Player</span>
          {columns.map((column) => (
            <span key={column} className={cell}>
              {column}
            </span>
          ))}
        </div>
        <PlayerRow
          highlighted
          rank={own?.rank}
          username={username}
          avatar={user?.avatar ?? null}
          hype={own?.hype ?? user?.hype ?? 0}
          kills={own?.kills ?? stats?.kills ?? 0}
          wins={own?.wins ?? stats?.wins ?? 0}
        />

        <h2 className="mt-2 text-sm font-bold text-white/60 uppercase">Top players</h2>
        {players.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map((player) => (
          <PlayerRow key={player.username} {...player} />
        ))}
        {players.length === 0 && (
          <p className="card py-4 text-center text-sm text-white/50">
            Nobody is on the leaderboard yet.
          </p>
        )}

        {pageCount > 1 && (
          <div className="mt-1.5 flex items-center justify-between">
            <Button
              icon
              aria-label="Previous page"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              <BiChevronLeft className="size-6" />
            </Button>
            <p className="text-sm font-bold text-white/60">
              {page + 1} / {pageCount}
            </p>
            <Button
              icon
              aria-label="Next page"
              disabled={page === pageCount - 1}
              onClick={() => setPage(page + 1)}
            >
              <BiChevronRight className="size-6" />
            </Button>
          </div>
        )}
      </div>
    </Page>
  );
};

export default LeaderboardPage;
