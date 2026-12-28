import { revealItemInDir } from "@tauri-apps/plugin-opener";
import { FaFolderOpen, FaPlay, FaStop, FaTrash } from "react-icons/fa";
import Button from "@/components/ui/Button";
import type { Build } from "@/lib/game";
import { formatSeason } from "@/lib/format";
import useLibrary from "@/stores/library";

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
      <div className="relative flex items-center justify-between gap-2 border-t border-white/50 bg-panel/80 px-3 py-2">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold">{formatSeason(build.version)}</h2>
          <p className="truncate text-xs text-white/50">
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
            {running ? <FaStop /> : <FaPlay />}
          </Button>
          <Button
            variant="secondary"
            icon
            aria-label="Open folder"
            onClick={() => revealItemInDir(build.path)}
          >
            <FaFolderOpen />
          </Button>
          <Button
            variant="secondary"
            icon
            aria-label="Remove from library"
            disabled={running}
            onClick={() => remove(build.path)}
          >
            <FaTrash />
          </Button>
        </div>
      </div>
    </article>
  );
};

export default BuildCard;
