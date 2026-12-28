import { useLayoutEffect } from "react";
import { palette, themes } from "@/lib/themes";
import useSettings from "@/stores/settings";

export const useTheme = () => {
  const id = useSettings((state) => state.theme);
  const theme = themes.find((entry) => entry.id === id) ?? themes[0];

  useLayoutEffect(() => {
    for (const [name, value] of Object.entries(palette(theme))) {
      document.documentElement.style.setProperty(`--color-${name}`, value);
    }
  }, [theme]);

  return theme;
};
