import type { ThemeDef } from "../engine";
import { roles, tokens } from "../roles";

// Coolnight (kpatdev's VS Code / Warp / opencode theme): deep navy, mint accent, neon cyan, purple and pink.
// Coolnight Light: icy off-white, deep green accent, ink navy text.

const dark = roles({
  canvas: "#011423",
  chrome: "#011423",
  surface: "#03182a",
  raised: "#0a2136",
  overlay: "#12243a",
  hover: "#0b1f33",
  active: "#1a2540",
  border: "#132c45",
  text: "#cbe0f0",
  muted: "#7f97ad",
  placeholder: "#6a7f99",
  accent: "#47ff9c",
  accentFg: "#01140c",
  accentHover: "#7affb8",
  accentSurface: "#06291e",
  accentSurfaceFg: "#7affb8",
  message: "#1b1f36",
  messageFg: "#edecee",
  code: "#000d18",
  terminal: "#011423",
  match: "#3d375e",
  error: ["#ff6767", "#ff8a8a", "#2a0d14"],
  warning: ["#ffca85", "#ffe073", "#2a2010"],
  update: ["#24eaf7", "#7af3fa", "#062a33"],
});

const light = roles({
  canvas: "#f3f7fa",
  chrome: "#edf3f7",
  surface: "#eaf1f6",
  raised: "#ffffff",
  overlay: "#ffffff",
  hover: "#e8f0f5",
  active: "#dff7ec",
  border: "#d4e0e9",
  text: "#011423",
  muted: "#4a6578",
  placeholder: "#7a8fa0",
  accent: "#0e9a62",
  accentFg: "#ffffff",
  accentHover: "#0c7a52",
  accentSurface: "#dff7ec",
  accentSurfaceFg: "#0c7a52",
  message: "#e6e0fa",
  messageFg: "#011423",
  code: "#e8f0f5",
  terminal: "#f3f7fa",
  match: "#e2d6ff",
  error: ["#d42020", "#b31a1a", "#fbe6e6"],
  warning: ["#c47a12", "#a8680f", "#f8eedc"],
  update: ["#0a8ca8", "#08748c", "#dff3f8"],
});

export const coolnight: ThemeDef = {
  id: "coolnight",
  name: "Coolnight",
  appearance: "dark",
  description:
    "Coolnight for T3 Code: deep navy with a mint accent and neon cyan, purple and pink, plus Coolnight Light. No outlines, frosted panels, a mint drifting glow, and a light streak around the message box: soft neon while idle, a randomly picked Coolnight palette while the agent works.",
  colors: dark,
  variants: { light },
  tokens: {
    light: tokens({ accent: "#0e9a62", canvas: "#f3f7fa", pop: "#ffffffc8", shimBase: "#4a6578", shimHi: "#6d46e0", shimInfoHi: "#7fe0b8", thumb: "#a8c0ce", dark: false }),
    dark: { ...tokens({ accent: "#47ff9c", canvas: "#011423", pop: "#0a2136bf", shimBase: "#7f97ad", shimHi: "#edecee", shimInfoHi: "#d6ffe8", thumb: "#214969", dark: true, glow: 0.9 }), sel: "#3d375e9f", link: "#24eaf7" },
  },
  // soft neon: mint, cyan, purple, pink with a pale ice tip
  idle: ["#5fd9a033", "#5fd9a0aa", "#4fc8d6aa", "#8f7ad8aa", "#c98ad6aa", "#dcecf8"],
  palettes: [
    { name: "Coolnight", w0: "#47ff9c40", w1: "#47ff9c", w2: "#24eaf7", w3: "#a277ff", wh: "#eafff4" },
    { name: "Mint", w0: "#47ff9c2b", w1: "#47ff9c80", w2: "#47ff9c", w3: "#61ffca", wh: "#eafff4" },
    { name: "Cyan", w0: "#24eaf72b", w1: "#24eaf780", w2: "#24eaf7", w3: "#24eaf7", wh: "#e4fdff" },
    { name: "Purple haze", w0: "#a277ff40", w1: "#a277ff", w2: "#c48aff", w3: "#f694ff", wh: "#fdeaff" },
    { name: "Neon", w0: "#44ffb140", w1: "#44ffb1", w2: "#b8f58a", w3: "#ffe073", wh: "#fffbe4" },
    { name: "Sunrise", w0: "#ffca8540", w1: "#ffca85", w2: "#ffa8c0", w3: "#f694ff", wh: "#fff0f8" },
    { name: "Electric", w0: "#0fc5ed2b", w1: "#0fc5ed80", w2: "#0fc5ed", w3: "#0fc5ed", wh: "#e0f8ff" },
    { name: "Synth", w0: "#f694ff40", w1: "#f694ff", w2: "#a277ff", w3: "#24eaf7", wh: "#ffffff" },
  ],
  // Coolnight Light's deeper terminal colors, so the streak reads on the off-white
  light: {
    idle: ["#4a657833", "#3aa07faa", "#3a95aaaa", "#7a62c8aa", "#b05ab8aa", "#214969"],
    palettes: [
      { name: "Coolnight", w0: "#0e9a6240", w1: "#0e9a62", w2: "#0a8ca8", w3: "#6d46e0", wh: "#3a2a8a" },
      { name: "Mint", w0: "#0e9a622b", w1: "#0e9a6280", w2: "#0e9a62", w3: "#0c8a68", wh: "#065a3c" },
      { name: "Cyan", w0: "#0a8ca82b", w1: "#0a8ca880", w2: "#0a8ca8", w3: "#0a8ca8", wh: "#05566a" },
      { name: "Purple haze", w0: "#6d46e040", w1: "#6d46e0", w2: "#9a40d0", w3: "#c13bc8", wh: "#6a1a70" },
      { name: "Neon", w0: "#0c8a6840", w1: "#0c8a68", w2: "#6a9a1a", w3: "#c49212", wh: "#7a5a08" },
      { name: "Sunrise", w0: "#c47a1240", w1: "#c47a12", w2: "#d4507a", w3: "#c13bc8", wh: "#7a1a5a" },
      { name: "Electric", w0: "#0284b82b", w1: "#0284b880", w2: "#0284b8", w3: "#0284b8", wh: "#014a6a" },
      { name: "Synth", w0: "#c13bc840", w1: "#c13bc8", w2: "#6d46e0", w3: "#0a8ca8", wh: "#011423" },
    ],
  },
};
