export interface Theme {
  id: string;
  name: string;
  hue: number;
  accent: number;
  saturation: number;
  colors?: Record<string, string>;
}

export const themes: Theme[] = [
  {
    id: "solis",
    name: "Solis",
    hue: 198,
    accent: 196,
    saturation: 1,
    colors: { accent: "#0c82ad", bright: "#11b3ee", blob: "#11b3ee", tint: "#8ee1ff" },
  },
  { id: "ocean", name: "Ocean", hue: 214, accent: 206, saturation: 1 },
  { id: "midnight", name: "Midnight", hue: 232, accent: 222, saturation: 0.9 },
  { id: "indigo", name: "Indigo", hue: 250, accent: 262, saturation: 0.85 },
  { id: "grape", name: "Grape", hue: 272, accent: 284, saturation: 0.8 },
  { id: "rose", name: "Rose", hue: 332, accent: 344, saturation: 0.8 },
  { id: "crimson", name: "Crimson", hue: 352, accent: 2, saturation: 0.85 },
  { id: "ember", name: "Ember", hue: 14, accent: 24, saturation: 0.9 },
  { id: "gold", name: "Gold", hue: 36, accent: 44, saturation: 0.9 },
  { id: "forest", name: "Forest", hue: 142, accent: 132, saturation: 0.75 },
  { id: "mint", name: "Mint", hue: 166, accent: 160, saturation: 0.85 },
  { id: "slate", name: "Slate", hue: 212, accent: 204, saturation: 0.3 },
];

export const palette = ({ hue, accent, saturation, colors }: Theme) => {
  const color = (angle: number, chroma: number, lightness: number) =>
    `hsl(${angle} ${Math.round(chroma * saturation)}% ${lightness}%)`;

  return {
    panel: color(hue, 71, 16),
    tile: color(hue, 77, 26),
    raised: color(hue, 77, 32),
    line: color(hue, 57, 36),
    glow: color(hue, 71, 32),
    depth: color(hue, 72, 14),
    accent: color(accent, 70, 30),
    bright: color(accent, 75, 42),
    blob: color(accent, 87, 50),
    tint: color(accent, 100, 78),
    ...colors,
  };
};

export const background = (theme: Theme) => {
  const { blob, glow, depth } = palette(theme);

  return [
    `radial-gradient(circle at 20% 25%, color-mix(in srgb, ${blob} 35%, transparent), transparent 50%)`,
    `radial-gradient(circle at 85% 80%, ${glow}, transparent 55%)`,
    `linear-gradient(${depth}, ${depth})`,
  ].join(", ");
};
