import type { ReactNode } from "react";
import { motion } from "motion/react";

interface PageProps {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}

const Page = ({ title, description, actions, children }: PageProps) => (
  <motion.div
    className="flex min-h-full flex-col px-4 py-3"
    initial={{ y: -20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
  >
    {title && (
      <header className="mb-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">{title}</h1>
          <p className="text-sm text-white/60">{description}</p>
        </div>
        {actions}
      </header>
    )}
    {children}
  </motion.div>
);

export default Page;
