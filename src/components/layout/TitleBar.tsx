import { getCurrentWindow } from "@tauri-apps/api/window";
import { BiMinus } from "react-icons/bi";
import { HiX } from "react-icons/hi";
import config from "@/config";

const controls = [
  { label: "Minimize", icon: BiMinus, action: () => getCurrentWindow().minimize() },
  { label: "Close", icon: HiX, action: () => getCurrentWindow().close() },
];

const TitleBar = () => (
  <header
    data-tauri-drag-region
    className="relative flex h-8 shrink-0 items-center justify-center border-b border-line"
  >
    <span className="pointer-events-none text-sm font-medium tracking-wide uppercase">
      {config.name}
    </span>
    <div className="absolute right-2 flex gap-2">
      {controls.map(({ label, icon: Icon, action }) => (
        <button
          key={label}
          aria-label={label}
          className="text-white/70 transition-colors hover:text-white"
          onClick={action}
        >
          <Icon className="size-5" />
        </button>
      ))}
    </div>
  </header>
);

export default TitleBar;
