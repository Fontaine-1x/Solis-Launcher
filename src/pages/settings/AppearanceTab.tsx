import { useTheme } from "@/hooks/useTheme";
import { background, themes } from "@/lib/themes";
import useSettings from "@/stores/settings";

const AppearanceTab = () => {
  const selected = useTheme();
  const setTheme = useSettings((state) => state.setTheme);

  return (
    <div className="grid grid-cols-5 gap-2">
      {themes.map((theme) => (
        <button
          key={theme.id}
          aria-pressed={theme === selected}
          className={`flex flex-col gap-1.5 rounded-lg border p-1.5 text-xs font-bold transition-colors ${theme === selected ? "border-white/70 bg-raised/60" : "border-white/40 text-white/70 hover:bg-raised/40"}`}
          onClick={() => setTheme(theme.id)}
        >
          <span className="h-10 w-full rounded-md" style={{ backgroundImage: background(theme) }} />
          {theme.name}
        </button>
      ))}
    </div>
  );
};

export default AppearanceTab;
