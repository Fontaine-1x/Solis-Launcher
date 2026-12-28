import type { ReactNode } from "react";
import type { IconType } from "react-icons";

interface PanelProps {
  title: string;
  icon: IconType;
  className?: string;
  children: ReactNode;
}

const Panel = ({ title, icon: Icon, className = "", children }: PanelProps) => (
  <section className={`card flex min-h-0 flex-col overflow-hidden ${className}`}>
    <h2 className="flex shrink-0 items-center gap-1.5 border-b border-white/40 px-3 py-1.5 text-xs font-bold text-white/60 uppercase">
      <Icon className="size-3.5" />
      {title}
    </h2>
    {children}
  </section>
);

export default Panel;
