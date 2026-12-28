import { revealItemInDir } from "@tauri-apps/plugin-opener";
import { FaPlay, FaStop } from "react-icons/fa";
import Button from "@/components/ui/Button";
import type { Build } from "@/lib/game";
import { formatSeason } from "@/lib/format";
import useLibrary from "@/stores/library";
import BuildMenu from "./BuildMenu";

interface BuildCardProps {
  build: Build;
  running: boolean;
  disabled: boolean;
  onLaunch: () => void;
  onClose: () => void;
}

const BuildCard = ({ build, running, disabled, onLaunch, onClose }: BuildCardProps) => {
  const remove = useLibrary((state) => state.remove);

  return (
    <article className="card group relative flex h-50 flex-col justify-end overflow-hidden">
      <img
        src="/home.png"
        alt=""
        className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-b from-panel/0 to-panel/85" />
      <div className="relative flex items-center justify-between gap-2 border-t border-white/50 bg-accent/20 px-3 py-2">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold">{formatSeason(build.version)}</h2>
          <p className="truncate text-[11px] font-thin text-white/50">
            {build.version}-CL-{build.changelist}
          </p>
        </div>
        <div className="flex gap-1.5">
          <Button
            icon
            aria-label={running ? "Close game" : "Launch game"}
            disabled={disabled}
            onClick={running ? onClose : onLaunch}
          >
            {running ? <FaStop className="size-3" /> : <FaPlay className="size-3" />}
          </Button>
          <BuildMenu
            disabled={running}
            onOpenFolder={() => revealItemInDir(build.path)}
            onRemove={() => remove(build.path)}
          />
        </div>
      </div>
    </article>
  );
};

export default BuildCard;
