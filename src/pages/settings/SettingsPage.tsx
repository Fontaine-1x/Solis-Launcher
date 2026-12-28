import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaInfoCircle, FaPalette, FaUser } from "react-icons/fa";
import Page from "@/components/ui/Page";
import AboutTab from "./AboutTab";
import AccountTab from "./AccountTab";
import AppearanceTab from "./AppearanceTab";

const tabs = [
  { id: "account", label: "Account", icon: FaUser, content: AccountTab },
  { id: "appearance", label: "Appearance", icon: FaPalette, content: AppearanceTab },
  { id: "about", label: "About", icon: FaInfoCircle, content: AboutTab },
];

const SettingsPage = () => {
  const [selected, setSelected] = useState(tabs[0]);
  const Content = selected.content;

  return (
    <Page title="Settings" description="Manage your account and how the launcher looks.">
      <div className="flex items-start gap-3">
        <nav className="card flex w-44 shrink-0 flex-col gap-0.5 p-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`flex h-8 items-center gap-2 rounded-md px-2.5 text-sm font-semibold transition-colors ${tab === selected ? "bg-white/15" : "text-white/80 hover:bg-white/10"}`}
              onClick={() => setSelected(tab)}
            >
              <tab.icon className="size-3.5" />
              {tab.label}
            </button>
          ))}
        </nav>
        <AnimatePresence mode="wait">
          <motion.section
            key={selected.id}
            className="card min-w-0 flex-1 p-4"
            initial={{ x: 12, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -12, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <h2 className="mb-3 border-b border-white/20 pb-3 text-lg font-semibold">
              {selected.label}
            </h2>
            <Content />
          </motion.section>
        </AnimatePresence>
      </div>
    </Page>
  );
};

export default SettingsPage;
