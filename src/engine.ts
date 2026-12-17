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
  /** theme-specific CSS appended after the engine's (a function gets told whether it's the plain build) */
  extraCss?: string | ((o: { plain: boolean }) => string);
  /** description for the plain build, when the generated one doesn't fit */
  plainDescription?: string;
};

/** the app shows one of these buttons while the agent works (stop, or queue/steer once you type) */
const WORKING =
  ':has(button[aria-label^="Stop gen"],button[aria-label^="Stopping"],button[aria-label^="Queue message"],button[aria-label^="Steer message"],button[aria-label^="Update queued"])';
/** the same buttons as one selector, for use inside another :has() (which can't nest) */
const WORKING_BUTTONS = `:is(${WORKING.slice(5, -1)})`;
/** the sidebar row's "Working" / "Setting up" status (the snooze wake time shares the color, not font-medium) */
const SIDEBAR_WORKING = ':has(span.font-medium.text-info-foreground)';
/** the sidebar row's "Failed" status (an unseen failed run) */
const SIDEBAR_FAILED = ':has(span.font-medium.text-error-foreground)';
/** the sidebar row's "Approval" status (Limited and Woke share the color, so match its shield icon too) */
const SIDEBAR_APPROVAL = ':has(span.font-medium.text-warning-foreground [class*="shield-question"])';
/** an approval request that is still waiting for an answer (answered ones become work entries) */
const PENDING_APPROVAL = '[data-v2-item-type="approval_request"]:not([data-work-entry-id])';
/** the error row a failed run leaves in the timeline */
const TIMELINE_ERROR = '[data-v2-item-type="error"]';
/** the message box is focused and holds a draft (the placeholder only renders while it's empty) */
const DRAFTING = ':focus-within:not(:has(div.text-placeholder.col-start-1))';
/** angle where the streak's head sits on the send button (bottom right of a wide box) */
const AWAIT_ANGLE = "106deg";
const PICK_STEP_S = 0.3;

const vars = (t: Record<string, string>) =>
  Object.entries(t)
    .map(([k, v]) => `--cs-${k}:${v}`)
    .join(";");

const pct = (i: number, n: number) => `${+((i * 100) / n).toFixed(3)}%`;

/** plain: the same colors and surfaces, with no streak (or its effects), no sidebar corner and no glows */
export type BuildOpts = { plain?: boolean };

export function buildCss(t: ThemeDef, { plain = false }: BuildOpts = {}): string {
  const fx = (css: string) => (plain ? "" : css);
  const n = t.palettes.length;
  if (n < 1) throw new Error(`${t.id}: needs at least one working palette`);
  const pickDur = `${+(n * PICK_STEP_S).toFixed(2)}s`;
  const init = t.palettes[n - 1]!;
  const w = t.streakWidth ?? 1.5;
  const frames = (ps: Palette[]) =>
    ps.map((p, i) => ` ${pct(i, n)}{--cs-w0:${p.w0};--cs-w1:${p.w1};--cs-w2:${p.w2};--cs-w3:${p.w3};--cs-wh:${p.wh}}`).join("\n");
  const keyframes = frames(t.palettes);
  const idleVars = (c: ThemeDef["idle"]) => c.map((x, i) => `--cs-r${i}:${x}`).join(";");
  const ringFrom = "from calc(var(--cs-a) + var(--cs-b) + var(--cs-c))";
  const idleRing = `conic-gradient(${ringFrom},transparent 0deg,transparent 220deg,var(--cs-r0) 250deg,var(--cs-r1) 275deg,var(--cs-r2) 300deg,var(--cs-r3) 322deg,var(--cs-r4) 342deg,var(--cs-r5) 352deg,transparent 360deg)`;
  const workRing = `conic-gradient(${ringFrom},transparent 0deg,transparent 230deg,var(--cs-w0) 255deg,var(--cs-w1) 285deg,var(--cs-w2) 315deg,var(--cs-w3) 340deg,var(--cs-wh) 352deg,transparent 360deg)`;
  const rTransition = [0, 1, 2, 3, 4, 5].map((i) => `--cs-r${i} 2.4s cubic-bezier(.6,0,.4,1)`).join(",");
  const modeColor = (mode: "light" | "dark", k: string) =>
    (t.appearance === mode ? t.colors[k] : t.variants[mode]?.[k]) ?? t.colors[k]!;
  const L = t.light;
  if (L && L.palettes.length !== n) throw new Error(`${t.id}: light palettes must match the dark count (${n})`);
  const lightCss = !L
    ? ""
    : `/* light mode: its own idle streak and palettes */
:root:not(.dark) [data-slot="composer-host"]:not(${WORKING})::after{${idleVars(L.idle)}}
:root:not(.dark){--cs-dot-base:${L.palettes[n - 1]!.w2}}
${n > 1 ? `@keyframes cs-pick-l{\n${frames(L.palettes)}\n}\n:root:not(.dark){animation-name:cs-pick-l}\n` : `:root:not(.dark){${(["w0", "w1", "w2", "w3", "wh"] as const).map((k) => `--cs-${k}:${L.palettes[0]![k]}`).join(";")}}\n`}`;

  return `/* ${t.name}, built by the t3code-themes streak engine. Light first; .dark after to win */
:root{${vars(t.tokens.light)};--cs-err:${modeColor("light", "error")};--cs-warn:${modeColor("light", "warning")};--cs-dot-base:${init.w2}}
.dark{${vars(t.tokens.dark)};--cs-err:${modeColor("dark", "error")};--cs-warn:${modeColor("dark", "warning")}}
::selection{background:var(--cs-sel)}
.chat-markdown a{color:var(--cs-link)}
::-webkit-scrollbar-thumb,[data-slot="scroll-area-thumb"]{background:var(--cs-thumb) !important;border-radius:999px}
::-webkit-scrollbar-thumb:hover,[data-slot="scroll-area-thumb"]:hover{background:var(--cs-thumb-hover) !important}

/* ${plain ? "flat background + grain" : "gradient glow (dark top, glow at bottom) + grain + one wide, centered glow that drifts gently"} */
[data-workspace-area="conversation"]{position:relative;isolation:isolate;overflow:clip;background:${fx("linear-gradient(0deg,var(--cs-glow) 0%,transparent 55%),")}var(--background,transparent) !important}
[data-workspace-area="conversation"]::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:var(--cs-grain);mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
${fx(`[data-workspace-area="conversation"]::after{content:"";position:absolute;left:-10%;right:-10%;bottom:-15%;height:65%;z-index:-2;pointer-events:none;background:radial-gradient(60% 75% at 50% 100%,var(--cs-drift),transparent 80%);animation:cs-drift 36s ease-in-out infinite alternate;will-change:transform}
@keyframes cs-drift{0%{transform:translate3d(-3%,0,0) scale(1)}50%{transform:translate3d(0,-2%,0) scale(1.05)}100%{transform:translate3d(3%,0,0) scale(1)}}
`)}.messages-timeline-scroll{background:transparent !important}

/* no sidebar edge */
[data-app-sidebar],[data-slot="sidebar-container"],[data-slot="sidebar-inner"],[data-slot="sidebar"]{border-color:transparent !important}

/* sidebar rows: eased hover and slight nudge */
[data-thread-item]{position:relative;border-radius:8px}
[data-thread-item]>*{transition:background-color .2s ease,transform .25s cubic-bezier(.2,.8,.2,1)}
[data-thread-item]:hover>*{transform:translateX(2px)}

${fx(`/* sidebar corner: a running thread gets a small glowing triangle tucked into its card's top-left corner
   (the card clips it to its rounded edge), the open thread's corner shows the palette its
   streak picked; threads you've left show the base streak color (their pick isn't on screen to read).
   A thread waiting for approval pulses amber; a failed run you haven't opened yet holds steady red. */
[data-thread-item]{--cs-dot:var(--cs-dot-base)}
[data-thread-item]:has([data-sidebar-row][aria-current="page"]){--cs-dot:var(--cs-w2)}
[data-thread-item]:is(${SIDEBAR_WORKING},${SIDEBAR_APPROVAL},${SIDEBAR_FAILED}) [data-sidebar-row]::before{content:"";position:absolute;top:0;left:0;width:13px;height:13px;background:linear-gradient(135deg,var(--cs-dot) 0 46%,transparent 54%);pointer-events:none;z-index:2;animation:cs-dot 1.8s ease-in-out infinite}
[data-thread-item]${SIDEBAR_APPROVAL}{--cs-dot:var(--cs-warn)}
[data-thread-item]${SIDEBAR_APPROVAL} [data-sidebar-row]::before{animation-duration:1s}
[data-thread-item]${SIDEBAR_FAILED}{--cs-dot:var(--cs-err)}
[data-thread-item]${SIDEBAR_FAILED} [data-sidebar-row]::before{animation:none;opacity:.9}
@keyframes cs-dot{0%,100%{opacity:.55}50%{opacity:1}}
`)}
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

/* composer: no stroke${fx(", centered even glow, gentle breathing while focused, brighter glow while the agent works")} */
[data-slot="composer-shell"],[data-slot="composer-host"]{--chat-composer-outline:transparent !important;--chat-composer-contrast-outline:transparent !important;--chat-composer-highlight:transparent !important}
[data-slot="composer-host"]::after{border-color:transparent !important;box-shadow:none !important}
[data-slot="composer-host"]{border-color:transparent !important;outline:none !important}
${fx(`[data-slot="composer-host"]:not(:focus-within):not(${WORKING.slice(1)}){box-shadow:0 0 28px -10px var(--cs-rest-shadow) !important}
[data-slot="composer-host"]:focus-within{animation:cs-breathe 4.5s ease-in-out infinite}
@keyframes cs-breathe{0%,100%{box-shadow:0 0 36px -8px var(--cs-focus-glow)}50%{box-shadow:0 0 44px -6px var(--cs-focus-glow-hi)}}
[data-slot="composer-host"]${WORKING}{animation:cs-work-glow 3s ease-in-out infinite !important}
@keyframes cs-work-glow{0%,100%{box-shadow:0 0 44px -6px color-mix(in srgb,var(--cs-w2) 25%,transparent)}50%{box-shadow:0 0 56px -4px color-mix(in srgb,var(--cs-w2) 40%,transparent)}}
`)}[data-slot="composer-host"] *:focus,[data-slot="composer-host"] *:focus-visible{outline:none !important}
.composer-tiptap,.composer-tiptap *{caret-color:var(--cs-accent)}

${fx(`/* light streak around the composer: a ${w}px ring on the box's own rounded outline (composer-host::after, the app's
   emptied outline layer), lit by a sweep that rotates around the box's center, so it eases through the middle of each
   long side and quickens near the corners. Idle: a calm streak. Working: one bright lap, then a steady orbit, in a
   palette picked per send. Themes can't run code, so the "random" pick is a hidden selector (cs-pick, on the page
   root so the sidebar shares it) that ticks through the palettes every ${PICK_STEP_S}s while idle and freezes the
   moment the agent starts working.
   Extras: the idle streak speeds up while you have a draft (a second, paused rotation added to the angle, so it
   never jumps); when a run ends the streak keeps orbiting while its colors fade from the palette back to idle
   (registered colors with a transition, which only fires on a change, not on load); when a run fails it turns red,
   stops and pulses, then fades back; while an approval waits it parks its head on the send button and pulses. */
@property --cs-a{syntax:'<angle>';inherits:false;initial-value:0deg}
@property --cs-b{syntax:'<angle>';inherits:false;initial-value:0deg}
@property --cs-c{syntax:'<angle>';inherits:false;initial-value:0deg}
${t.idle.map((c, i) => `@property --cs-r${i}{syntax:'<color>';inherits:false;initial-value:${c}}`).join("\n")}
@property --cs-w0{syntax:'<color>';inherits:true;initial-value:${init.w0}}
@property --cs-w1{syntax:'<color>';inherits:true;initial-value:${init.w1}}
@property --cs-w2{syntax:'<color>';inherits:true;initial-value:${init.w2}}
@property --cs-w3{syntax:'<color>';inherits:true;initial-value:${init.w3}}
@property --cs-wh{syntax:'<color>';inherits:true;initial-value:${init.wh}}
/* ${t.palettes.map((p) => p.name).join(", ")} */
${n > 1 ? `@keyframes cs-pick{\n${keyframes}\n}\n:root{animation:cs-pick ${pickDur} step-end infinite}\n:root:has([data-slot="composer-host"] ${WORKING_BUTTONS}),:root:has(${PENDING_APPROVAL}){animation-play-state:paused}\n` : ""}
/* rotation: three angles add up. --cs-a is one steady orbit that never restarts (Chrome keeps a running animation
   across rule changes when its name and spot in the list stay the same), --cs-b is a one-off extra lap at send (or a
   counter-spin that holds the head still while the error flare plays), --cs-c is the draft speed-up, paused unless
   you have a draft. */
[data-slot="composer-host"]::after{border:0 !important;padding:${w}px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;background:${idleRing} !important;${idleVars(t.idle)};transition:${rTransition};opacity:1}
[data-slot="composer-host"]::after{animation:cs-orbit 4.5s linear infinite,cs-spin-c 9s linear infinite;animation-play-state:running,paused}
[data-slot="composer-host"]${WORKING}::after{background:${workRing} !important;--cs-r0:var(--cs-w0);--cs-r1:var(--cs-w1);--cs-r2:var(--cs-w2);--cs-r3:var(--cs-w2);--cs-r4:var(--cs-w3);--cs-r5:var(--cs-wh);transition:none;opacity:1}
[data-slot="composer-host"]${WORKING}::after{animation:cs-orbit 4.5s linear infinite,cs-spin-c 9s linear infinite,cs-lap 1.4s cubic-bezier(.4,0,.2,1) 1;animation-play-state:running,paused,running}
[data-slot="composer-host"]${DRAFTING}::after{animation-play-state:running}
@keyframes cs-orbit{from{--cs-a:0deg}to{--cs-a:360deg}}
@keyframes cs-lap{from{--cs-b:0deg}to{--cs-b:360deg}}
@keyframes cs-spin-c{from{--cs-c:0deg}to{--cs-c:360deg}}
/* error flare: the open thread shows the error row a failed run leaves; the streak turns red and holds still (the
   counter-spin cancels the orbit for one full period, so it ends where it started), pulses, then fades back to idle.
   It also plays when you open a thread whose last run failed. */
:root:has(${TIMELINE_ERROR}) [data-slot="composer-host"]:not(${WORKING})::after{animation:cs-orbit 4.5s linear infinite,cs-spin-c 9s linear infinite,cs-hold 4.5s linear 1,cs-flare 4.5s ease-out 1;animation-play-state:running,paused,running,running}
@keyframes cs-hold{from{--cs-b:0deg}to{--cs-b:-360deg}}
@keyframes cs-flare{0%,50%{--cs-r0:color-mix(in srgb,var(--cs-err) 25%,transparent);--cs-r1:color-mix(in srgb,var(--cs-err) 60%,transparent);--cs-r2:var(--cs-err);--cs-r3:var(--cs-err);--cs-r4:color-mix(in srgb,var(--cs-err) 75%,#fff);--cs-r5:color-mix(in srgb,var(--cs-err) 45%,#fff)}0%,20%,40%{opacity:1}10%,30%{opacity:.35}50%{opacity:1}}
/* approval pause: while a request waits for you, the streak parks its head on the send button and pulses */
:root:has(${PENDING_APPROVAL}) [data-slot="composer-host"]::after{background:${workRing} !important;--cs-a:${AWAIT_ANGLE};--cs-b:0deg;--cs-c:0deg}
:root:has(${PENDING_APPROVAL}) [data-slot="composer-host"]::after{animation:cs-await 1.6s ease-in-out infinite !important}
@keyframes cs-await{0%,100%{opacity:.4}50%{opacity:1}}
${lightCss}${t.lightInvert ? `:root:not(.dark) [data-slot="composer-host"]::after,:root:not(.dark) [data-sidebar-row]::before{filter:invert(1)}\n` : ""}
`)}/* send button: glow on hover, press-down on click */
[data-chat-composer-form] button[type="submit"]{transition:box-shadow .25s ease,transform .12s ease,background-color .2s ease}
${fx(`[data-chat-composer-form] button[type="submit"]:not(:disabled):hover{box-shadow:0 0 0 4px var(--cs-sel),0 6px 20px -4px var(--cs-send-glow)}
`)}[data-chat-composer-form] button[type="submit"]:not(:disabled):active{transform:scale(.92)}

/* buttons and inputs: fill only, soft glow on focus */
[data-slot="button"],[data-slot="input"],[data-slot="select-trigger"]{border-color:transparent !important}
[data-slot="input"]:focus-within,[data-slot="select-trigger"]:focus-visible{border-color:transparent !important;box-shadow:${plain ? "none" : "0 0 0 1px transparent,0 0 18px -4px var(--cs-focus-glow)"} !important}

/* floating panels + thread details card: frosted, no stroke */
[data-slot="popover-popup"],[data-slot="menu-popup"],[data-slot="dialog-popup"],[data-thread-details-card]{background:var(--cs-pop) !important;-webkit-backdrop-filter:blur(16px) saturate(1.3);backdrop-filter:blur(16px) saturate(1.3);border-color:transparent !important;box-shadow:0 20px 44px -14px var(--cs-pop-shadow) !important}
[data-slot="popover-popup"],[data-slot="menu-popup"]{transform-origin:var(--transform-origin,top center);animation:cs-pop .18s cubic-bezier(.2,.8,.2,1) both}
[data-slot="dialog-popup"]{animation:cs-pop .22s cubic-bezier(.2,.8,.2,1) both}
@keyframes cs-pop{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
[data-thread-details-card] [data-thread-details-unit],[data-thread-details-card] [data-thread-details-block]{border-color:transparent !important}

/* respect Reduce motion */
@media (prefers-reduced-motion: reduce){[data-workspace-area="conversation"]::after,[data-timeline-row-kind],[data-timeline-row-kind] svg,.live-tool-shine,[data-thread-item] [class*="text-info-foreground"],[data-sidebar-row]::before,:root,[data-slot="composer-host"]::after,[data-slot="composer-host"],[data-slot="popover-popup"],[data-slot="menu-popup"],[data-slot="dialog-popup"]{animation:none !important}[data-thread-item]>*{transition:none !important}[data-slot="composer-host"]::after{opacity:0 !important}[data-thread-item]:hover>*{transform:none}}
${t.extraCss ? `\n/* ${t.name} */\n${typeof t.extraCss === "function" ? t.extraCss({ plain }) : t.extraCss}\n` : ""}`;
}

export function buildTheme(t: ThemeDef, opts: BuildOpts = {}) {
  return {
    version: 1,
    id: opts.plain ? `${t.id}-plain` : t.id,
    name: opts.plain ? `${t.name} Plain` : t.name,
    appearance: t.appearance,
    description: opts.plain ? plainDescription(t) : t.description,
    canvas: t.colors.canvas,
    accent: t.colors.accent,
    colors: t.colors,
    variants: t.variants,
    css: buildCss(t, opts),
  };
}

/** the plain build's description: the theme's own, cut before the streak sentence and its glow mentions */
function plainDescription(t: ThemeDef) {
  if (t.plainDescription) return t.plainDescription;
  const lead = t.description.split(/, (?:and )?(?:a |an )?[^,]*streak/i)[0]!.replace(/,? ?(?:and )?(?:a |an )?[^,]*glow[^,]*/gi, "");
  return `${lead.replace(/[.,]\s*$/, "")}. Plain version: the same colors with no streak, effects or glows.`;
}
