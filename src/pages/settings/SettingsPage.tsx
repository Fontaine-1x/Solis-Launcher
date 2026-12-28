import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaInfoCircle, FaPalette, FaUser } from "react-icons/fa";
import Page from "@/components/ui/Page";
import config from "@/config";
import AboutTab from "./AboutTab";
import AccountTab from "./AccountTab";
import AppearanceTab from "./AppearanceTab";

const sections = [
  {
    title: "Information",
    tabs: [
      {
        label: "Account",
        description: `The ${config.name} account you are signed in with.`,
        icon: FaUser,
        content: AccountTab,
      },
      {
        label: "Information",
        description: `About this copy of the ${config.name} launcher.`,
        icon: FaInfoCircle,
        content: AboutTab,
      },
    ],
  },
  {
    title: "Launcher",
    tabs: [
      {
        label: "Appearance",
        description: "Make the launcher yours. Your theme is saved on this computer.",
        icon: FaPalette,
        content: AppearanceTab,
      },
    ],
  },
];

const SettingsPage = () => {
  const [selected, setSelected] = useState(sections[0].tabs[0]);
  const Content = selected.content;

  return (
    <Page title="Settings" description="Manage your account and how the launcher behaves.">
      <div className="flex items-start gap-3">
        <nav className="card flex w-44 shrink-0 flex-col gap-0.5 p-1.5">
          {sections.map(({ title, tabs }) => (
            <div
              key={title}
              className="flex flex-col gap-0.5 not-first:mt-2 not-first:border-t not-first:border-white/30 not-first:pt-2.5"
            >
              <p className="px-1.5 pb-0.5 text-[11px] font-bold text-white/50 uppercase">{title}</p>
              {tabs.map((tab) => (
                <button
                  key={tab.label}
                  className={`flex h-8 items-center gap-2 rounded-md px-2.5 text-sm font-semibold transition-colors ${tab === selected ? "bg-white/15" : "text-white/80 hover:bg-white/10"}`}
                  onClick={() => setSelected(tab)}
                >
                  <tab.icon className="size-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <AnimatePresence mode="wait">
          <motion.section
            key={selected.label}
            className="card min-w-0 flex-1 p-4"
            initial={{ x: 12, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -12, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="mb-4 border-b border-white/20 pb-3">
              <h2 className="text-lg leading-tight font-semibold">{selected.label}</h2>
              <p className="text-sm text-white/60">{selected.description}</p>
            </div>
            <Content />
          </motion.section>
        </AnimatePresence>
      </div>
    </Page>
  );
};

export default SettingsPage;
