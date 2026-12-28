import { getCurrentWindow } from "@tauri-apps/api/window";
import { BiMinus } from "react-icons/bi";
import { HiX } from "react-icons/hi";
import config from "@/config";

const controls = [
  { label: "Minimize", icon: BiMinus, size: "size-5", action: () => getCurrentWindow().minimize() },
  { label: "Close", icon: HiX, size: "size-4", action: () => getCurrentWindow().close() },
];

const TitleBar = () => (
  <header
    data-tauri-drag-region
    className="flex h-8 shrink-0 items-center border-b border-line pr-2"
  >
    <span className="pointer-events-none flex-1 text-center font-inter text-sm font-medium tracking-wide uppercase">
      {config.name}
    </span>
    <div className="flex items-center gap-2.5">
      {controls.map(({ label, icon: Icon, size, action }) => (
        <button
          key={label}
          aria-label={label}
          className="text-white/70 transition-colors hover:text-white"
          onClick={action}
        >
          <Icon className={size} />
        </button>
      ))}
    </div>
  </header>
);

export default TitleBar;
