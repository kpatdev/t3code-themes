import type { Palette, ThemeDef } from "../engine";
import { roles, tokens } from "../roles";

/** multicolor palette: tail, body, middle, front, tip */
const P = (name: string, a: string, b: string, c: string, tip: string): Palette => ({ name, w0: a + "40", w1: a, w2: b, w3: c, wh: tip });
/** single-color palette */
const S = (name: string, c: string, tip: string): Palette => ({ name, w0: c + "2b", w1: c + "80", w2: c, w3: c, wh: tip });

const dark = roles({
  canvas: "#030d12",
  chrome: "#04111a",
  surface: "#05121a",
  raised: "#0a1d28",
  overlay: "#0e2430",
  hover: "#081923",
  active: "#10283a",
  border: "#0f2633",
  text: "#c4dde6",
  muted: "#6e909e",
  placeholder: "#587886",
  accent: "#3ee0d0",
  accentFg: "#01140f",
  accentHover: "#6ae8dc",
  accentSurface: "#06282a",
  accentSurfaceFg: "#6ae8dc",
  message: "#0c2230",
  messageFg: "#dcecf2",
  code: "#020a0e",
  terminal: "#030d12",
  match: "#0e3a40",
  error: ["#e07a80", "#f0959a", "#2a1418"],
  warning: ["#d6b56f", "#e6c98c", "#24201a"],
  update: ["#7ac4f0", "#9ad4f6", "#0a2030"],
});

// Shallows: sunlit sea-glass white with a deep teal accent
const light = roles({
  canvas: "#f0f7f8",
  chrome: "#e6f1f3",
  surface: "#eaf4f6",
  raised: "#ffffff",
  overlay: "#ffffff",
  hover: "#dfeef1",
  active: "#d2e9ec",
  border: "#d6e7ea",
  text: "#0a2028",
  muted: "#4a6a74",
  placeholder: "#7a949c",
  accent: "#0a8a86",
  accentFg: "#ffffff",
  accentHover: "#08706c",
  accentSurface: "#d8f0ee",
  accentSurfaceFg: "#086a66",
  message: "#d8ebef",
  messageFg: "#0a2028",
  code: "#e4eff2",
  terminal: "#f0f7f8",
  match: "#bfe4e4",
  error: ["#c0392f", "#a3302a", "#fbe7e5"],
  warning: ["#8c6411", "#7a570e", "#f7efdc"],
  update: ["#2a6ab0", "#225a96", "#e2ecf8"],
});

export const abyss: ThemeDef = {
  id: "abyss",
  name: "Abyss",
  appearance: "dark",
  description:
    "Deep-sea T3 Code theme: blue-black with a bioluminescent teal accent, plus a sunlit light mode (Shallows). No outlines, frosted panels, a teal glow rising from below, and a light streak around the message box: drifting sea colors while idle, a randomly picked sea-life palette while the agent works.",
  colors: dark,
  variants: { light },
  tokens: {
    light: tokens({ accent: "#0a8a86", canvas: "#f0f7f8", pop: "#ffffffc8", shimBase: "#4a6a74", shimHi: "#0a8a86", shimInfoHi: "#7ad8d0", thumb: "#b4ccd2", dark: false }),
    dark: tokens({ accent: "#3ee0d0", canvas: "#030d12", pop: "#0a1d28c0", shimBase: "#6e909e", shimHi: "#e8fffc", shimInfoHi: "#d0fffa", thumb: "#12303e", dark: true, glow: 1.3 }),
  },
  idle: ["#2a8a9a33", "#2a8a9a", "#3a9ab8", "#4a7ac8", "#2ab8a8", "#c8f4f0"],
  palettes: [
    P("Bioluminescence", "#3ee0d0", "#4ac8f0", "#8a7aff", "#e8fffc"),
    S("Lagoon", "#3ee0d0", "#e0fffa"),
    S("Jellyfish", "#c88aff", "#f4ecff"),
    P("Anglerfish", "#f0c84a", "#f0a04a", "#3ee0d0", "#fff8e0"),
    S("Kelp", "#6ad48a", "#e8fff0"),
    S("Deep blue", "#4a8af0", "#e4eeff"),
    P("Coral", "#ff8a7a", "#ff7aa8", "#c88aff", "#fff0f0"),
    S("Pearl", "#d8e4ec", "#ffffff"),
  ],
  light: {
    idle: ["#4a8a9433", "#3a8a94aa", "#3a7ab0aa", "#5a62b8aa", "#2a9a8caa", "#0a3a48"],
    palettes: [
      P("Bioluminescence", "#0a9a90", "#1a7ab8", "#5a48c8", "#1a1a5a"),
      S("Lagoon", "#0a8a86", "#03403e"),
      S("Jellyfish", "#8a48c8", "#3a1a5a"),
      P("Anglerfish", "#c08a10", "#c0601a", "#0a8a86", "#4a2a04"),
      S("Kelp", "#2a8a4a", "#0e3a1e"),
      S("Deep blue", "#1a5ab8", "#0a2a5a"),
      P("Coral", "#d0503a", "#c83a6a", "#8a48c8", "#4a1020"),
      S("Pearl", "#5a7480", "#1a2a30"),
    ],
  },
};
