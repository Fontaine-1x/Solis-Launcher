import type { ReactNode } from "react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { motion } from "motion/react";
import { FaDiscord } from "react-icons/fa";
import config from "@/config";
import Particles from "./Particles";

interface NoticeProps {
  icon?: string;
  title: string;
  description: string;
  status: string;
  detail: string;
  children: ReactNode;
}

const Notice = ({
  icon = "/icon.png",
  title,
  description,
  status,
  detail,
  children,
}: NoticeProps) => (
  <motion.div
    className="relative flex h-full items-center justify-center"
    initial={{ y: -12, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
  >
    <Particles />
    <div className="relative flex w-95 flex-col gap-5 rounded-md border border-white/55 bg-panel/70 p-7 text-center backdrop-blur-xl">
      <div>
        <img src={icon} alt="" className="mx-auto mb-4 size-16 object-contain" />
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-white/60">{description}</p>
      </div>
      <div className="flex items-center gap-2.5 rounded-md border border-white/20 bg-depth/50 px-3 py-2.5 text-left">
        <span className="size-2 rounded-full bg-amber-400" />
        <div>
          <p className="text-xs font-bold">{status}</p>
          <p className="text-xs text-white/50">{detail}</p>
        </div>
      </div>
      {children}
      <button
        className="flex items-center justify-center gap-1.5 text-xs text-white/60 transition-colors hover:text-white"
        onClick={() => openUrl(config.links.discord)}
      >
        <FaDiscord />
        Need help? Join our Discord
      </button>
    </div>
  </motion.div>
);

export default Notice;
