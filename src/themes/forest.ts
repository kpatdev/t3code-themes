import type { Palette, ThemeDef } from "../engine";
import { roles, tokens } from "../roles";

/** multicolor palette: tail, body, middle, front, tip */
const P = (name: string, a: string, b: string, c: string, tip: string): Palette => ({ name, w0: a + "40", w1: a, w2: b, w3: c, wh: tip });
/** single-color palette */
const S = (name: string, c: string, tip: string): Palette => ({ name, w0: c + "2b", w1: c + "80", w2: c, w3: c, wh: tip });

const dark = roles({
  canvas: "#0b100c",
  chrome: "#0e140f",
  surface: "#0d130e",
  raised: "#162019",
  overlay: "#1a251d",
  hover: "#131b15",
  active: "#1c271f",
  border: "#1f2b22",
  text: "#d8e2d6",
  muted: "#8a9a8a",
  placeholder: "#6e7e6e",
  accent: "#8fc79a",
  accentFg: "#08140b",
  accentHover: "#a8d6b0",
  accentSurface: "#18301f",
  accentSurfaceFg: "#a8d6b0",
  message: "#1d2a20",
  messageFg: "#e4ece2",
  code: "#070b08",
  terminal: "#0a0f0b",
  match: "#2a3e2e",
  error: ["#d98a7a", "#e8a294", "#261612"],
  warning: ["#d6b56f", "#e6c98c", "#24201a"],
  update: ["#8ac4c0", "#a4d6d2", "#132220"],
});

// Meadow: soft sunlit green-white with a deep moss accent
const light = roles({
  canvas: "#f4f6f0",
  chrome: "#ebefe5",
  surface: "#eff2ea",
  raised: "#fcfdf9",
  overlay: "#fcfdf9",
  hover: "#e4e9dc",
  active: "#dae4d2",
  border: "#dde3d4",
  text: "#1c261e",
  muted: "#5a6a5a",
  placeholder: "#869486",
  accent: "#3e7a4a",
  accentFg: "#ffffff",
  accentHover: "#30643a",
  accentSurface: "#dcebdd",
  accentSurfaceFg: "#2e5e38",
  message: "#e0e8d8",
  messageFg: "#1c261e",
  code: "#ebefe5",
  terminal: "#f4f6f0",
  match: "#cfe2c8",
  error: ["#b8433a", "#9c362e", "#fbe8e5"],
  warning: ["#8c6411", "#7a570e", "#f7efdc"],
  update: ["#2a7a74", "#22645f", "#def0ee"],
});

export const forest: ThemeDef = {
  id: "forest",
  name: "Forest",
  appearance: "dark",
  description:
    "Woodland T3 Code theme: deep green-black with a sage accent, plus a sunlit light mode (Meadow). No outlines, frosted panels, a soft green glow, and a light streak around the message box: fern, lichen, bark and moss while idle, a randomly picked woodland palette while the agent works.",
  colors: dark,
  variants: { light },
  tokens: {
    light: tokens({ accent: "#3e7a4a", canvas: "#f4f6f0", pop: "#fcfdf9c8", shimBase: "#5a6a5a", shimHi: "#3e7a4a", shimInfoHi: "#a8d6b0", thumb: "#b8c4b4", dark: false }),
    dark: tokens({ accent: "#8fc79a", canvas: "#0b100c", pop: "#162019b8", shimBase: "#8a9a8a", shimHi: "#f0f8ec", shimInfoHi: "#e4f4e6", thumb: "#26332a", dark: true }),
  },
  // fern, lichen, bark, moss
  idle: ["#7aa88033", "#7aa880", "#b8c48a", "#a08468", "#6a9a7a", "#e8f0e0"],
  palettes: [
    P("Fern", "#6fd48a", "#a8e06a", "#e0e88a", "#f4fbe8"),
    S("Moss", "#8fc79a", "#eef8ee"),
    S("Pine", "#5ab894", "#e4f8f0"),
    S("Lichen", "#c4d48a", "#f8fbe8"),
    P("Firefly", "#e8e06a", "#b8e06a", "#6fd48a", "#fffbe0"),
    S("Dew", "#7ad0cc", "#e8fbfa"),
    P("Autumn leaf", "#d4904a", "#c8b05a", "#8fc79a", "#fbf0e0"),
    S("Birch", "#e0dccc", "#ffffff"),
  ],
  light: {
    idle: ["#6a8a6a33", "#5a8a60aa", "#8a9a4aaa", "#8a6a4aaa", "#4a7a5aaa", "#1c261e"],
    palettes: [
      P("Fern", "#2a9a4a", "#6a9a1a", "#a0901a", "#1a3008"),
      S("Moss", "#3e7a4a", "#14301a"),
      S("Pine", "#1a7a5a", "#06301e"),
      S("Lichen", "#7a8a2a", "#2a3008"),
      P("Firefly", "#a8981a", "#6a9a1a", "#2a9a4a", "#2a2a04"),
      S("Dew", "#1a8a84", "#063a36"),
      P("Autumn leaf", "#b8602a", "#a0801a", "#3e7a4a", "#3a1a04"),
      S("Birch", "#6a6a5a", "#22221c"),
    ],
  },
};
