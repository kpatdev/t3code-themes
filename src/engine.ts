// The streak engine: the CSS shared by every animated theme in this repo. A theme supplies colors,
// a set of --cs-* tokens for each appearance, an idle streak and its working palettes; this file
// turns them into the `css` string T3 Code applies after its own styles.

export type Palette = {
  name: string;
  /** tail (faint), body, middle, front, tip: the streak's colors from back to front */
  w0: string;
  w1: string;
  w2: string;
  w3: string;
  wh: string;
};

export type ThemeDef = {
  id: string;
  name: string;
  appearance: "dark" | "light";
  description: string;
  colors: Record<string, string>;
  variants: { light?: Record<string, string>; dark?: Record<string, string> };
  /** --cs-* custom properties (without the prefix) for light mode and dark mode */
  tokens: { light: Record<string, string>; dark: Record<string, string> };
  /** idle streak, back to front: [tail, color 1, color 2, color 3, color 4, tip] */
  idle: [string, string, string, string, string, string];
  /** working palettes; one is picked per send */
  palettes: Palette[];
  /** ring width in px (default 1.5) */
  streakWidth?: number;
  /** invert the streak ring in light mode (for grayscale palettes built for a dark canvas) */
  lightInvert?: boolean;
  /** light-mode idle streak and working palettes (same count as `palettes`), for palettes that only read on dark */
  light?: { idle: ThemeDef["idle"]; palettes: Palette[] };
  /** theme-specific CSS appended after the engine's */
  extraCss?: string;
};

/** the app shows one of these buttons while the agent works (stop, or queue/steer once you type) */
const WORKING =
  ':has(button[aria-label^="Stop gen"],button[aria-label^="Stopping"],button[aria-label^="Queue message"],button[aria-label^="Steer message"],button[aria-label^="Update queued"])';
/** the same buttons as one selector, for use inside another :has() (which can't nest) */
const WORKING_BUTTONS = `:is(${WORKING.slice(5, -1)})`;
/** the sidebar row's "Working" / "Setting up" status (the snooze wake time shares the color, not font-medium) */
const SIDEBAR_WORKING = ':has(span.font-medium.text-info-foreground)';
const PICK_STEP_S = 0.3;

const vars = (t: Record<string, string>) =>
  Object.entries(t)
    .map(([k, v]) => `--cs-${k}:${v}`)
    .join(";");

const pct = (i: number, n: number) => `${+((i * 100) / n).toFixed(3)}%`;

export function buildCss(t: ThemeDef): string {
  const n = t.palettes.length;
  if (n < 1) throw new Error(`${t.id}: needs at least one working palette`);
  const pickDur = `${+(n * PICK_STEP_S).toFixed(2)}s`;
  const init = t.palettes[n - 1]!;
  const w = t.streakWidth ?? 1.5;
  const frames = (ps: Palette[]) =>
    ps.map((p, i) => ` ${pct(i, n)}{--cs-w0:${p.w0};--cs-w1:${p.w1};--cs-w2:${p.w2};--cs-w3:${p.w3};--cs-wh:${p.wh}}`).join("\n");
  const keyframes = frames(t.palettes);
  const idleRing = (c: ThemeDef["idle"]) =>
    `conic-gradient(from var(--cs-a),transparent 0deg,transparent 220deg,${c[0]} 250deg,${c[1]} 275deg,${c[2]} 300deg,${c[3]} 322deg,${c[4]} 342deg,${c[5]} 352deg,transparent 360deg)`;
  const L = t.light;
  if (L && L.palettes.length !== n) throw new Error(`${t.id}: light palettes must match the dark count (${n})`);
  const lightCss = !L
    ? ""
    : `/* light mode: its own idle streak and palettes */
:root:not(.dark) [data-slot="composer-host"]:not(${WORKING})::after{background:${idleRing(L.idle)} !important}
:root:not(.dark) [data-thread-item]{--cs-dot:${L.palettes[n - 1]!.w2}}
${n > 1 ? `@keyframes cs-pick-l{\n${frames(L.palettes)}\n}\n:root:not(.dark){animation-name:cs-pick-l}\n` : `:root:not(.dark){${(["w0", "w1", "w2", "w3", "wh"] as const).map((k) => `--cs-${k}:${L.palettes[0]![k]}`).join(";")}}\n`}`;

  return `/* ${t.name}, built by the t3code-themes streak engine. Light first; .dark after to win */
:root{${vars(t.tokens.light)}}
.dark{${vars(t.tokens.dark)}}
::selection{background:var(--cs-sel)}
.chat-markdown a{color:var(--cs-link)}
::-webkit-scrollbar-thumb,[data-slot="scroll-area-thumb"]{background:var(--cs-thumb) !important;border-radius:999px}
::-webkit-scrollbar-thumb:hover,[data-slot="scroll-area-thumb"]:hover{background:var(--cs-thumb-hover) !important}

/* gradient glow (dark top, glow at bottom) + grain + one wide, centered glow that drifts gently */
[data-workspace-area="conversation"]{position:relative;isolation:isolate;overflow:clip;background:linear-gradient(0deg,var(--cs-glow) 0%,transparent 55%),var(--background,transparent) !important}
[data-workspace-area="conversation"]::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:var(--cs-grain);mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
[data-workspace-area="conversation"]::after{content:"";position:absolute;left:-10%;right:-10%;bottom:-15%;height:65%;z-index:-2;pointer-events:none;background:radial-gradient(60% 75% at 50% 100%,var(--cs-drift),transparent 80%);animation:cs-drift 36s ease-in-out infinite alternate;will-change:transform}
@keyframes cs-drift{0%{transform:translate3d(-3%,0,0) scale(1)}50%{transform:translate3d(0,-2%,0) scale(1.05)}100%{transform:translate3d(3%,0,0) scale(1)}}
.messages-timeline-scroll{background:transparent !important}

/* no sidebar edge */
[data-app-sidebar],[data-slot="sidebar-container"],[data-slot="sidebar-inner"],[data-slot="sidebar"]{border-color:transparent !important}

/* sidebar rows: eased hover and slight nudge */
[data-thread-item]{position:relative;border-radius:8px}
[data-thread-item]>*{transition:background-color .2s ease,transform .25s cubic-bezier(.2,.8,.2,1)}
[data-thread-item]:hover>*{transform:translateX(2px)}

/* sidebar working corner: a running thread gets a small glowing triangle tucked into its card's top-left corner
   (the card clips it to its rounded edge), the open thread's corner shows the palette its
   streak picked; threads you've left show the base streak color (their pick isn't on screen to read) */
[data-thread-item]{--cs-dot:${init.w2}}
[data-thread-item]:has([data-sidebar-row][aria-current="page"]){--cs-dot:var(--cs-w2)}
[data-thread-item]${SIDEBAR_WORKING} [data-sidebar-row]::before{content:"";position:absolute;top:0;left:0;width:13px;height:13px;background:linear-gradient(135deg,var(--cs-dot) 0 46%,transparent 54%);pointer-events:none;z-index:2;animation:cs-dot 1.8s ease-in-out infinite}
@keyframes cs-dot{0%,100%{opacity:.55}50%{opacity:1}}

/* header: translucent, blurred, no bottom line */
[data-chat-header]{background:var(--cs-header) !important;-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);border-color:transparent !important;box-shadow:none !important}

/* message entrance */
[data-timeline-row-kind]{animation:cs-rise .42s cubic-bezier(.2,.8,.2,1) both}
@keyframes cs-rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

/* shimmer: retint the app's own live-line shine (Thinking, tool calls), plus the busy "Working for..." header */
@keyframes cs-shimmer{from{background-position:120% 0}to{background-position:-20% 0}}
.live-tool-shine{background-image:linear-gradient(to right,transparent,var(--cs-shim-hi),transparent),linear-gradient(var(--cs-shim-base),var(--cs-shim-base)) !important;animation-timing-function:linear !important;animation-duration:2.4s !important}
[data-timeline-row-kind="working"],button[aria-busy="true"][data-scroll-anchor-ignore]>span{background:linear-gradient(100deg,var(--cs-shim-base) 35%,var(--cs-shim-hi) 50%,var(--cs-shim-base) 65%) 0 0/300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:cs-shimmer 2.4s linear infinite}
[data-timeline-row-kind="working"] *{-webkit-text-fill-color:transparent}
[data-timeline-row-kind="working"] svg{-webkit-text-fill-color:initial}
/* pulsing icon on live lines */
:is(div,span):has(> .live-tool-shine) svg,:is(div,span):has(> * > .live-tool-shine) svg{animation:cs-icon-pulse 2.4s ease-in-out infinite;transform-origin:center}
@keyframes cs-icon-pulse{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
/* shimmer on the sidebar's "Working" status */
[data-thread-item] [class*="text-info-foreground"]{background:linear-gradient(100deg,var(--cs-shim-info) 35%,var(--cs-shim-info-hi) 50%,var(--cs-shim-info) 65%) 0 0/300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:cs-shimmer 2.4s linear infinite}
[data-thread-item] [class*="text-info-foreground"] svg{-webkit-text-fill-color:initial}

/* the strip under the composer (environment, access) sits on the page itself: no glass panel */
[data-slot="composer-context-strip"]{background:transparent !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;box-shadow:none !important}

/* code blocks and user messages: fill only */
.chat-markdown-codeblock{border-radius:10px;border-color:transparent !important}
[data-user-message-bubble]{border-color:transparent !important;outline:none !important}

/* composer: no stroke, centered even glow, gentle breathing while focused, brighter glow while the agent works */
[data-slot="composer-shell"],[data-slot="composer-host"]{--chat-composer-outline:transparent !important;--chat-composer-contrast-outline:transparent !important;--chat-composer-highlight:transparent !important}
[data-slot="composer-host"]::after{border-color:transparent !important;box-shadow:none !important}
[data-slot="composer-host"]{border-color:transparent !important;outline:none !important}
[data-slot="composer-host"]:not(:focus-within):not(${WORKING.slice(1)}){box-shadow:0 0 28px -10px var(--cs-rest-shadow) !important}
[data-slot="composer-host"]:focus-within{animation:cs-breathe 4.5s ease-in-out infinite}
@keyframes cs-breathe{0%,100%{box-shadow:0 0 36px -8px var(--cs-focus-glow)}50%{box-shadow:0 0 44px -6px var(--cs-focus-glow-hi)}}
[data-slot="composer-host"]${WORKING}{animation:cs-work-glow 3s ease-in-out infinite !important}
@keyframes cs-work-glow{0%,100%{box-shadow:0 0 44px -6px color-mix(in srgb,var(--cs-w2) 25%,transparent)}50%{box-shadow:0 0 56px -4px color-mix(in srgb,var(--cs-w2) 40%,transparent)}}
[data-slot="composer-host"] *:focus,[data-slot="composer-host"] *:focus-visible{outline:none !important}
.composer-tiptap,.composer-tiptap *{caret-color:var(--cs-accent)}

/* light streak around the composer: a ${w}px ring on the box's own rounded outline (composer-host::after, the app's
   emptied outline layer), lit by a sweep that rotates around the box's center, so it eases through the middle of each
   long side and quickens near the corners. Idle: a calm streak. Working: one bright lap, then a steady orbit, in a
   palette picked per send. Themes can't run code, so the "random" pick is a hidden selector (cs-pick, on the page
   root so the sidebar shares it) that ticks through the palettes every ${PICK_STEP_S}s while idle and freezes the
   moment the agent starts working. */
@property --cs-a{syntax:'<angle>';inherits:false;initial-value:0deg}
@property --cs-w0{syntax:'<color>';inherits:true;initial-value:${init.w0}}
@property --cs-w1{syntax:'<color>';inherits:true;initial-value:${init.w1}}
@property --cs-w2{syntax:'<color>';inherits:true;initial-value:${init.w2}}
@property --cs-w3{syntax:'<color>';inherits:true;initial-value:${init.w3}}
@property --cs-wh{syntax:'<color>';inherits:true;initial-value:${init.wh}}
/* ${t.palettes.map((p) => p.name).join(", ")} */
${n > 1 ? `@keyframes cs-pick{\n${keyframes}\n}\n:root{animation:cs-pick ${pickDur} step-end infinite}\n:root:has([data-slot="composer-host"] ${WORKING_BUTTONS}){animation-play-state:paused}\n` : ""}
[data-slot="composer-host"]::after{border:0 !important;padding:${w}px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;background:${idleRing(t.idle)} !important;opacity:1;animation:cs-orbit 4.5s linear infinite}
[data-slot="composer-host"]${WORKING}::after{background:conic-gradient(from var(--cs-a),transparent 0deg,transparent 230deg,var(--cs-w0) 255deg,var(--cs-w1) 285deg,var(--cs-w2) 315deg,var(--cs-w3) 340deg,var(--cs-wh) 352deg,transparent 360deg) !important;opacity:1;animation:cs-orbit 1.4s cubic-bezier(.4,0,.2,1) 1,cs-orbit 4.5s linear 1.4s infinite}
@keyframes cs-orbit{from{--cs-a:0deg}to{--cs-a:360deg}}
${lightCss}${t.lightInvert ? `:root:not(.dark) [data-slot="composer-host"]::after,:root:not(.dark) [data-sidebar-row]::before{filter:invert(1)}\n` : ""}
/* send button: glow on hover, press-down on click */
[data-chat-composer-form] button[type="submit"]{transition:box-shadow .25s ease,transform .12s ease,background-color .2s ease}
[data-chat-composer-form] button[type="submit"]:not(:disabled):hover{box-shadow:0 0 0 4px var(--cs-sel),0 6px 20px -4px var(--cs-send-glow)}
[data-chat-composer-form] button[type="submit"]:not(:disabled):active{transform:scale(.92)}

/* buttons and inputs: fill only, soft glow on focus */
[data-slot="button"],[data-slot="input"],[data-slot="select-trigger"]{border-color:transparent !important}
[data-slot="input"]:focus-within,[data-slot="select-trigger"]:focus-visible{border-color:transparent !important;box-shadow:0 0 0 1px transparent,0 0 18px -4px var(--cs-focus-glow) !important}

/* floating panels + thread details card: frosted, no stroke */
[data-slot="popover-popup"],[data-slot="menu-popup"],[data-slot="dialog-popup"],[data-thread-details-card]{background:var(--cs-pop) !important;-webkit-backdrop-filter:blur(16px) saturate(1.3);backdrop-filter:blur(16px) saturate(1.3);border-color:transparent !important;box-shadow:0 20px 44px -14px var(--cs-pop-shadow) !important}
[data-slot="popover-popup"],[data-slot="menu-popup"]{transform-origin:var(--transform-origin,top center);animation:cs-pop .18s cubic-bezier(.2,.8,.2,1) both}
[data-slot="dialog-popup"]{animation:cs-pop .22s cubic-bezier(.2,.8,.2,1) both}
@keyframes cs-pop{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
[data-thread-details-card] [data-thread-details-unit],[data-thread-details-card] [data-thread-details-block]{border-color:transparent !important}

/* respect Reduce motion */
@media (prefers-reduced-motion: reduce){[data-workspace-area="conversation"]::after,[data-timeline-row-kind],[data-timeline-row-kind] svg,.live-tool-shine,[data-thread-item] [class*="text-info-foreground"],[data-sidebar-row]::before,:root,[data-slot="composer-host"],[data-slot="popover-popup"],[data-slot="menu-popup"],[data-slot="dialog-popup"]{animation:none !important}[data-thread-item]>*{transition:none !important}[data-slot="composer-host"]::after{opacity:0 !important}[data-thread-item]:hover>*{transform:none}}
${t.extraCss ? `\n/* ${t.name} */\n${t.extraCss}\n` : ""}`;
}

export function buildTheme(t: ThemeDef) {
  return {
    version: 1,
    id: t.id,
    name: t.name,
    appearance: t.appearance,
    description: t.description,
    canvas: t.colors.canvas,
    accent: t.colors.accent,
    colors: t.colors,
    variants: t.variants,
    css: buildCss(t),
  };
}
