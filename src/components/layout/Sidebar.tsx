import { openUrl } from "@tauri-apps/plugin-opener";
import { motion } from "motion/react";
import type { IconType } from "react-icons";
import { FaCog, FaQuestionCircle } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { GoHomeFill } from "react-icons/go";
import { IoFolderOpen, IoPodium } from "react-icons/io5";
import { NavLink } from "react-router";
import config from "@/config";

const pages = [
  { path: "/", label: "Home", icon: GoHomeFill },
  { path: "/library", label: "Library", icon: IoFolderOpen },
  { path: "/shop", label: "Shop", icon: FaCartShopping },
  { path: "/leaderboard", label: "Leaderboard", icon: IoPodium },
];

const itemStyle =
  "flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-sm font-semibold transition-colors";

const PageLink = ({ path, label, icon: Icon }: { path: string; label: string; icon: IconType }) => (
  <NavLink
    to={path}
    draggable={false}
    className={({ isActive }) =>
      `${itemStyle} ${isActive ? "bg-white/15" : "text-white/70 hover:bg-white/8 hover:text-white"}`
    }
  >
    <Icon className="size-4.5" />
    {label}
  </NavLink>
);

const Sidebar = () => (
  <motion.nav
    className="flex w-45 shrink-0 flex-col gap-0.5 border-r border-line px-1 pb-1.5"
    initial={{ x: -30, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
  >
    <div data-tauri-drag-region className="flex justify-center pt-1">
      <img src="/icon.png" alt="" className="pointer-events-none size-12" />
    </div>
    <div className="mx-auto mb-1.5 h-0.5 w-4/5 bg-linear-to-r from-transparent via-white/30 to-transparent" />
    {pages.map((page) => (
      <PageLink key={page.path} {...page} />
    ))}
    <button
      className={`${itemStyle} mt-auto text-white/70 hover:bg-white/8 hover:text-white`}
      onClick={() => openUrl(config.links.discord)}
    >
      <FaQuestionCircle className="size-4.5" />
      Support
    </button>
    <PageLink path="/settings" label="Settings" icon={FaCog} />
  </motion.nav>
);

export default Sidebar;
