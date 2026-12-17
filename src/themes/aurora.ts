import type { Palette, ThemeDef } from "../engine";
import { roles, tokens } from "../roles";

/** multicolor palette: tail, body, middle, front, tip */
const P = (name: string, a: string, b: string, c: string, tip: string): Palette => ({ name, w0: a + "40", w1: a, w2: b, w3: c, wh: tip });
/** single-color palette */
const S = (name: string, c: string, tip: string): Palette => ({ name, w0: c + "2b", w1: c + "80", w2: c, w3: c, wh: tip });

const dark = roles({
  canvas: "#060a10",
  chrome: "#080d14",
  surface: "#070c12",
  raised: "#0f1620",
  overlay: "#131b27",
  hover: "#0c121b",
  active: "#151e2b",
  border: "#172130",
  text: "#d6e2ec",
  muted: "#7f90a2",
  placeholder: "#66788c",
  accent: "#6af0b0",
  accentFg: "#03140c",
  accentHover: "#8af4c4",
  accentSurface: "#0a2a20",
  accentSurfaceFg: "#8af4c4",
  message: "#141c2c",
  messageFg: "#e6eef6",
  code: "#04070b",
  terminal: "#060a10",
  match: "#1a3a3a",
  error: ["#e07a80", "#f0959a", "#2a1418"],
  warning: ["#d6b56f", "#e6c98c", "#24201a"],
  update: ["#8a8aff", "#a8a8ff", "#14142e"],
});

// Dawn: pale morning sky with a deep green accent and a faint violet tint
const light = roles({
  canvas: "#f4f6fa",
  chrome: "#ebeff5",
  surface: "#eef1f6",
  raised: "#ffffff",
  overlay: "#ffffff",
  hover: "#e4e9f1",
  active: "#dbe6ea",
  border: "#dde3ec",
  text: "#141c28",
  muted: "#55627a",
  placeholder: "#8590a4",
  accent: "#1a9a6a",
  accentFg: "#ffffff",
  accentHover: "#147e56",
  accentSurface: "#dcf2e8",
  accentSurfaceFg: "#137a52",
  message: "#e6e4f6",
  messageFg: "#141c28",
  code: "#e8ecf3",
  terminal: "#f4f6fa",
  match: "#d4e8f0",
  error: ["#c0392f", "#a3302a", "#fbe7e5"],
  warning: ["#8c6411", "#7a570e", "#f7efdc"],
  update: ["#5a4ac8", "#4a3aa8", "#ebe8fa"],
});

export const aurora: ThemeDef = {
  id: "aurora",
  name: "Aurora",
  appearance: "dark",
  description:
    "Polar-night T3 Code theme: near-black sky with soft green and violet aurora bands in the chat background and a mint accent, plus a pale dawn light mode. No outlines, frosted panels, and a light streak around the message box: aurora colors while idle, a randomly picked aurora palette while the agent works.",
  colors: dark,
  variants: { light },
  tokens: {
    light: tokens({ accent: "#1a9a6a", canvas: "#f4f6fa", pop: "#ffffffc8", shimBase: "#55627a", shimHi: "#5a4ac8", shimInfoHi: "#8ad8b4", thumb: "#bcc6d4", dark: false, glow: 0.9 }),
    dark: tokens({ accent: "#6af0b0", canvas: "#060a10", pop: "#0f1620b0", shimBase: "#7f90a2", shimHi: "#ffffff", shimInfoHi: "#e4fff2", thumb: "#1c2838", dark: true }),
  },
  // aurora bands: a diagonal veil across the chat plus two glows (green, violet) drifting at the bottom
  // the plain build keeps the bands but drops the glow from below
  extraCss: ({ plain }) => `[data-workspace-area="conversation"]{background:linear-gradient(170deg,transparent 30%,var(--cs-band-a) 50%,var(--cs-band-b) 65%,transparent 80%),${plain ? "" : "linear-gradient(0deg,var(--cs-glow) 0%,transparent 55%),"}var(--background) !important}
[data-workspace-area="conversation"]::after{background:radial-gradient(50% 60% at 30% 100%,var(--cs-band-c),transparent 75%),radial-gradient(45% 55% at 75% 100%,var(--cs-band-d),transparent 75%) !important}
:root{--cs-band-a:#1a9a6a0a;--cs-band-b:#5a4ac80c;--cs-band-c:#1a9a6a14;--cs-band-d:#5a4ac814}
.dark{--cs-band-a:#6af0b012;--cs-band-b:#8a6aff14;--cs-band-c:#6af0b022;--cs-band-d:#8a6aff22}`,
  idle: ["#4ab88a33", "#4ab88a", "#4aa8b8", "#7a6ad0", "#b86aa8", "#e4fff2"],
  palettes: [
    P("Borealis", "#6af0b0", "#4ad0e0", "#8a6aff", "#f0fff8"),
    P("Australis", "#ff6aa8", "#b46aff", "#6a8aff", "#fff0f8"),
    S("Green veil", "#6af0b0", "#f0fff8"),
    S("Violet arc", "#a88aff", "#f4f0ff"),
    P("Solar wind", "#ffd06a", "#6af0b0", "#4ad0e0", "#fffbe8"),
    S("Polar", "#a8e8ff", "#ffffff"),
    P("Corona", "#6af0b0", "#ff6aa8", "#ffd06a", "#ffffff"),
    S("Midnight", "#6a8aff", "#eef2ff"),
  ],
  light: {
    idle: ["#3a9a7a33", "#3a9a7aaa", "#3a8aa0aa", "#6a5ac0aa", "#a05a98aa", "#1a2a3a"],
    palettes: [
      P("Borealis", "#1a9a6a", "#1a8aa8", "#5a4ac8", "#1a1a4a"),
      P("Australis", "#c83a7a", "#8a3ac8", "#3a5ac8", "#2a0a3a"),
      S("Green veil", "#1a9a6a", "#063a28"),
      S("Violet arc", "#6a4ac8", "#2a1a5a"),
      P("Solar wind", "#c0901a", "#1a9a6a", "#1a8aa8", "#3a2a04"),
      S("Polar", "#2a7aa8", "#0a2a40"),
      P("Corona", "#1a9a6a", "#c83a7a", "#c0901a", "#1a1a1a"),
      S("Midnight", "#3a4ab8", "#0e1440"),
    ],
  },
};
