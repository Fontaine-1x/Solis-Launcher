import { useState } from "react";
import { BiMenu } from "react-icons/bi";
import { FaFolderOpen, FaTrash } from "react-icons/fa";
import Button from "@/components/ui/Button";

interface BuildMenuProps {
  disabled: boolean;
  onOpenFolder: () => void;
  onRemove: () => void;
}

const BuildMenu = ({ disabled, onOpenFolder, onRemove }: BuildMenuProps) => {
  const [open, setOpen] = useState(false);

  const items = [
    { label: "Open folder", icon: FaFolderOpen, action: onOpenFolder, disabled: false },
    { label: "Remove", icon: FaTrash, action: onRemove, disabled },
  ];

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Button icon aria-label="Build options" aria-expanded={open} onClick={() => setOpen(!open)}>
        <BiMenu className="size-5" />
      </Button>
      {open && (
        <div className="absolute right-0 bottom-full mb-1.5 flex w-44 flex-col gap-0.5 rounded-lg border border-white/50 bg-panel p-1 shadow-2xl shadow-black/50">
          {items.map(({ label, icon: Icon, action, disabled }) => (
            <button
              key={label}
              disabled={disabled}
              className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm font-bold text-white/80 transition-colors enabled:hover:bg-white/15 enabled:hover:text-white disabled:opacity-50"
              onClick={() => {
                setOpen(false);
                action();
              }}
            >
              <Icon className="size-3.5" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuildMenu;
