export type OverlayMode = "bare" | "leaves" | "blossoms" | "orchard";

export type PaletteId = "moss" | "cherry" | "autumn" | "moon" | "ember" | "frost";

export type RGB = readonly [number, number, number];

export type Palette = {
  id: PaletteId;
  name: string;
  skyTop: RGB;
  skyBottom: RGB;
  haze: RGB;
  ground: RGB;
  groundTop: RGB;
  hill: RGB;
  barkDark: RGB;
  barkLight: RGB;
  leafA: RGB;
  leafB: RGB;
  blossomA: RGB;
  blossomB: RGB;
  blossomCenter: RGB;
  celestial: RGB;
  celestialGlow: RGB;
  grass: RGB;
  particle: RGB;
};

export type TreeParams = {
  seed: number;
  angle: number;
  depth: number;
  length: number;
  wind: number;
  overlay: OverlayMode;
  palette: PaletteId;
};

export type Foliage = {
  along: number;
  angle: number;
  size: number;
  mix: number;
  kind: 0 | 1;
};

export type TreeNode = {
  length: number;
  width: number;
  angle: number;
  depth: number;
  phase: number;
  sway: number;
  start: number;
  dur: number;
  children: TreeNode[];
  foliage: Foliage[];
};

export const DEFAULT_PARAMS: TreeParams = {
  seed: 74091,
  angle: 26,
  depth: 10,
  length: 1,
  wind: 0.38,
  overlay: "leaves",
  palette: "moss",
};
