// Expands a short list of seed colors into every T3 Code color role, the way Cool Slate assigns them.

export type Seeds = {
  canvas: string;
  /** sidebar, title bar chrome */
  chrome: string;
  surface: string;
  raised: string;
  overlay: string;
  hover: string;
  active: string;
  border: string;
  text: string;
  muted: string;
  placeholder: string;
  accent: string;
  accentFg: string;
  accentHover: string;
  accentSurface: string;
  accentSurfaceFg: string;
  message: string;
  messageFg: string;
  code: string;
  terminal: string;
  match: string;
  error: [string, string, string];
  warning: [string, string, string];
  update: [string, string, string];
};

export function roles(s: Seeds): Record<string, string> {
  return {
    canvas: s.canvas,
    accent: s.accent,
    chrome: s.chrome,
    toolbar: s.canvas,
    toolbarForeground: s.text,
    toolbarBorder: s.border,
    toolbarControl: s.raised,
    toolbarControlForeground: s.text,
    toolbarControlHover: s.hover,
    surface: s.surface,
    surfaceRaised: s.raised,
    surfaceOverlay: s.overlay,
    text: s.text,
    textMuted: s.muted,
    border: s.border,
    input: s.raised,
    focus: s.accent,
    accentForeground: s.accentFg,
    secondary: s.raised,
    secondaryForeground: s.text,
    muted: s.surface,
    mutedForeground: s.muted,
    placeholder: s.placeholder,
    secondaryLabel: s.muted,
    iconMuted: s.muted,
    error: s.error[0],
    errorForeground: s.error[1],
    errorSurface: s.error[2],
    warning: s.warning[0],
    warningForeground: s.warning[1],
    warningSurface: s.warning[2],
    update: s.update[0],
    updateForeground: s.update[1],
    updateSurface: s.update[2],
    accentSurface: s.accentSurface,
    accentSurfaceForeground: s.accentSurfaceFg,
    messageSurface: s.message,
    messageForeground: s.messageFg,
    messageAction: s.accent,
    messageActionForeground: s.accentFg,
    messageActionHover: s.accentHover,
    codeBackground: s.code,
    codeForeground: s.text,
    searchMatchBackground: s.match,
    searchMatchForeground: s.text,
    searchMatchActiveBackground: s.accent,
    searchMatchActiveForeground: s.accentFg,
    sidebar: s.chrome,
    sidebarForeground: s.text,
    sidebarMutedForeground: s.muted,
    sidebarControlSurface: s.raised,
    sidebarRowHover: s.hover,
    sidebarRowActive: s.active,
    sidebarRowSelected: s.active,
    sidebarBorder: s.border,
    terminalBackground: s.terminal,
    terminalForeground: s.text,
    terminalCursor: s.accent,
    terminalSelection: s.match,
    terminalScrollbar: s.border,
    terminalScrollbarHover: s.placeholder,
  };
}

/** --cs-* tokens derived from an accent and a few surface colors; override any key after calling */
export function tokens(o: {
  accent: string;
  canvas: string;
  pop: string;
  shimBase: string;
  shimHi: string;
  shimInfoHi: string;
  thumb: string;
  dark: boolean;
  glow?: number;
  grain?: number;
}): Record<string, string> {
  const a = (alpha: number) => o.accent + Math.round(alpha * 255).toString(16).padStart(2, "0");
  const g = o.glow ?? 1;
  return {
    sel: a(o.dark ? 0.18 : 0.19),
    thumb: o.thumb + "80",
    "thumb-hover": o.thumb,
    link: o.accent,
    accent: o.accent,
    glow: g ? a(0.1 * g) : "transparent",
    drift: g ? a(0.08 * g) : "transparent",
    "focus-glow": a(0.18),
    "focus-glow-hi": a(0.26),
    "rest-shadow": o.dark ? "#00000066" : "#0000001a",
    pop: o.pop,
    "pop-shadow": o.dark ? "#000000aa" : "#00000033",
    header: o.canvas + "b8",
    "send-glow": a(o.dark ? 0.4 : 0.35),
    grain: String(o.grain ?? (o.dark ? 0.07 : 0.05)),
    "shim-base": o.shimBase,
    "shim-hi": o.shimHi,
    "shim-info": o.accent,
    "shim-info-hi": o.shimInfoHi,
  };
}
