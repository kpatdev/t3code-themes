# t3code-themes

Themes for [T3 Code](https://github.com/pingdotgg/t3code).

All ten share the **streak engine**: no outlines, frosted panels, and a Gemini-style light streak around the message box. It's calm while idle, then makes one bright lap when you send and keeps orbiting in a randomly picked palette while the agent works.

The GIFs are recorded from each theme's real CSS on a mock of the T3 Code window ([`scripts/record.ts`](scripts/record.ts)), not from the app itself.

## Themes

### Slate

[`themes/slate.json`](themes/slate.json)

![Slate: idle streak, then a send](media/slate.gif)

A cool blue-slate theme with a steel-blue accent: near-black slate in dark mode, icy off-white in light mode. It was called Cool Slate (Frost/Storm).

- **Idle streak:** muted multicolor (sage, sand, clay, periwinkle).
- **Working palettes:** Aurora, Sunset, Glacier, Indigo, Rose quartz, Mint, Moonlight and Steel blue.
- **Atmosphere:** a soft steel-blue glow that drifts at the bottom of the chat, plus a light grain.

### Coolnight

[`themes/coolnight.json`](themes/coolnight.json)

![Coolnight: idle streak, then a send](media/coolnight.gif)

![Coolnight Light: idle streak, then a send](media/coolnight-light.gif)

The Coolnight colors from the VS Code, Warp and opencode themes: deep navy with a mint accent, neon cyan, purple and pink, and a mint glow at the bottom of the chat. Light mode is Coolnight Light, an icy off-white with a deep green accent. It has its own streak colors, so they stay visible on the light background.

- **Idle streak:** soft neon (mint, cyan, purple, pink) with a pale ice tip.
- **Working palettes:** Coolnight, Mint, Cyan, Purple haze, Neon, Sunrise, Electric and Synth.

### Abyss

[`themes/abyss.json`](themes/abyss.json)

![Abyss: idle streak, then a send](media/abyss.gif)

![Abyss light mode (Shallows): idle streak, then a send](media/abyss-light.gif)

Deep-sea blue-black with a bioluminescent teal accent and a stronger teal glow rising from the bottom of the chat. Light mode (Shallows) is a sunlit sea-glass white with a deep teal accent.

- **Idle streak:** drifting sea colors (teal, ocean blue, indigo).
- **Working palettes:** Bioluminescence, Lagoon, Jellyfish, Anglerfish, Kelp, Deep blue, Coral and Pearl.

### Aurora

[`themes/aurora.json`](themes/aurora.json)

![Aurora: idle streak, then a send](media/aurora.gif)

![Aurora light mode (Dawn): idle streak, then a send](media/aurora-light.gif)

A near-black polar sky with a mint accent. A faint green and violet aurora veil crosses the chat, with two glows drifting at the bottom. Light mode (Dawn) is a pale morning sky with a deep green accent and fainter bands.

- **Idle streak:** green, teal, violet and rose.
- **Working palettes:** Borealis, Australis, Green veil, Violet arc, Solar wind, Polar, Corona and Midnight.

### Forest

[`themes/forest.json`](themes/forest.json)

![Forest: idle streak, then a send](media/forest.gif)

![Forest light mode (Meadow): idle streak, then a send](media/forest-light.gif)

Deep green-black with a sage accent. Light mode (Meadow) is a soft sunlit green-white with a deep moss accent.

- **Idle streak:** fern, lichen, bark and moss.
- **Working palettes:** Fern, Moss, Pine, Lichen, Firefly, Dew, Autumn leaf and Birch.

### Warm Ember

[`themes/warm-ember.json`](themes/warm-ember.json)

![Warm Ember: idle streak, then a send](media/warm-ember.gif)

Charcoal and amber, with a warm drifting glow. Light mode (Ash) is a warm off-white with a burnt-orange accent.

- **Idle streak:** smoldering ash, rust, amber and coal red.
- **Working palettes:** Ember, Flame, Copper, Honey, Dusk, Rose gold, Gold leaf and Lava.

### Paper

[`themes/paper.json`](themes/paper.json)

![Paper: idle streak, then a send](media/paper.gif)

Light-first, for daytime: warm paper and an ink-blue accent. It has no background glow, only a faint grain. Dark mode is a soft charcoal.

- **Idle streak:** a graphite pencil line that fades into ink.
- **Working palettes:** Ink blue, Indigo ink, Teal ink, Crimson, Forest, Plum, Sepia and Highlighter.

### OLED Void

[`themes/oled-void.json`](themes/oled-void.json)

![OLED Void: idle streak, then a send](media/oled-void.gif)

True black for OLED screens, with no grain, glow or resting shadow. The streak is a 1px neon line. Light mode is plain white with a teal accent.

- **Idle streak:** dim cyan.
- **Working palettes:** Cyan, Magenta, Lime, Violet and Synthwave.

### Mono

[`themes/mono.json`](themes/mono.json)

![Mono: idle streak, then a send](media/mono.gif)

Grayscale only: every effect with the color taken out. In light mode the streak inverts so it stays visible.

- **Idle streak:** a dim graphite trace.
- **Working palettes:** White, Silver and Chrome.

### Slate Classic

[`themes/slate-classic.json`](themes/slate-classic.json)

![Slate Classic: idle streak, then a send](media/slate-classic.gif)

The original colors: a lighter blue-slate than Slate, a soft off-white light mode and the same steel-blue accent. It has the same streak, palettes and effects as Slate. It was called Cool Slate.

## Plain versions

Every theme also comes as a plain version, `themes/<id>-plain.json` (named "Slate Plain", "Coolnight Plain" and so on). It has the same colors, light mode, no-outline look, frosted panels, shimmer and small motion. It drops the streak and all its effects, the sidebar corner, and every glow: the glow at the bottom of the chat, the drifting glow, the message box glow, and the send button and input focus glows. Aurora Plain keeps its aurora bands.

## What the streak engine does

![Streak effects in Slate: a draft speeds up the idle streak, a send makes one lap, an approval parks the streak on the send button, the run finishes and fades back to idle, then a failed run turns it red](media/slate-effects.gif)

![The same effects in Coolnight Light](media/coolnight-light-effects.gif)

- **No outlines:** no border on the message box, your messages, code blocks, buttons, inputs, menus or the sidebar edge. Surfaces are separated by shade and soft glows instead.
- **Message box streak:** calm idle colors. When you send, it makes one quick bright lap, then orbits in a palette picked at random for that send, and the glow under the box takes the same color.
- **Draft speed-up:** while the box is focused and holds a draft, the idle streak orbits about 1.5 times faster.
- **Approval pause:** while a request waits for your approval, the streak parks its head on the send button and pulses.
- **Finish lap:** when a run ends, the streak keeps orbiting while its colors fade from the run's palette back to idle.
- **Error flare:** when a run fails, the streak turns red (the theme's error color), holds still and pulses, then fades back to idle and orbits again.
- **Sidebar corner:** a thread that's working gets a small glowing triangle in its card's top-left corner. The open thread's corner matches its streak's palette. Threads you've navigated away from show the theme's base streak color, because their pick isn't on screen for the theme to read. A thread waiting for approval pulses in the theme's warning color, and a failed run you haven't opened yet holds steady in its error color.
- **Working cues:** the "Working" status in the sidebar and the live "Thinking" and tool lines shimmer, and their icons pulse gently.
- **Frosted panels:** menus, popovers, dialogs and the thread details card blur what's behind them.
- **Small motion:** messages rise in as they appear, menus scale up from where they open, sidebar rows ease on hover, and the send button glows and presses down.

All animations turn off when "Reduce motion" is on in macOS.

## Install

1. Open a theme file above and copy its JSON.
2. In T3 Code, go to **Settings → Themes → Import theme** and paste it.

## Development

Every theme is generated. Edit the sources in `src/`, not the JSON in `themes/`.

- [`src/engine.ts`](src/engine.ts) holds the shared CSS. Each theme in [`src/themes/`](src/themes) supplies its colors, `--cs-*` tokens, idle streak and working palettes. A theme can also give light mode its own idle streak and palettes (`light`), as Coolnight, Abyss, Aurora and Forest do, and add its own CSS (`extraCss`), as Aurora does for its bands.
- `bun run build` writes `themes/<id>.json` and the plain version `themes/<id>-plain.json`. The plain build is the same engine with `plain: true`, and a theme's `extraCss` can be a function that receives that flag, as Aurora's does.
- `bun scripts/apply.ts <id>` installs a built theme into `~/.t3/userdata/themes`. The app watches that folder, so a theme that's already selected updates live.
- `bun run gifs [id ...]` re-records the GIFs in `media/`. Add `--light` to record light mode, or `--effects` for the longer effects demo (`<id>-effects.gif`). It needs Google Chrome and ffmpeg.

## Notes

- Built and tested on T3 Code Nightly in dark mode. Light modes haven't been checked as closely in the real app.
- The CSS relies on some of the app's internal attributes and labels, such as the "Stop generation" button, the sidebar's "Working" status and the `live-tool-shine` class. A T3 Code update that renames them can switch off individual effects. The colors keep working either way.
- Themes can't run code, so the "random" palette comes from a hidden selector on the page root. It steps through the palettes every 0.3 seconds while the box is idle and freezes when the agent starts working. Which palette you get depends on how long the box sat idle. If you apply a theme mid-run, the first palette holds until the run ends.
- The error flare keys off the error row a failed run leaves in the timeline, since the app marks a failure as seen as soon as it's on screen. So it also plays when you open a thread whose last run failed, or scroll an older error back into view.
- The draft speed-up reacts to having a draft, not to keystrokes, since CSS can't see typing itself.
