# t3code-themes

Themes for [T3 Code](https://github.com/pingdotgg/t3code).

## Themes

### Cool Slate (Frost/Storm)

[`themes/cool-slate-frost-storm.json`](themes/cool-slate-frost-storm.json)

A cool blue-slate theme with a steel-blue accent.

- **Storm** in dark mode: near-black slate. **Frost** in light mode: icy off-white.
- **No outlines:** no border on the message box, your messages, code blocks, buttons, inputs, menus or the sidebar edge. Surfaces are separated by shade and soft glows instead.
- **Atmosphere:** a soft steel-blue glow that drifts slowly at the bottom of the chat, plus a light grain.
- **Frosted panels:** menus, popovers, dialogs and the thread details card blur what's behind them.
- **Message box light streak** (Gemini-style):
  - While idle, a muted multicolor streak (sage, sand, clay, periwinkle) circles the box.
  - When you send, it makes one quick bright lap, then keeps orbiting while the agent works, in a palette picked at random from eight: Aurora, Sunset, Glacier, Indigo, Rose quartz, Mint, Moonlight and Steel blue.
- **Working cues:** the box's glow brightens while the agent works, the "Working" status in the sidebar and the live "Thinking" and tool lines get a steel-blue shimmer, and their icons pulse gently.
- **Small motion:** messages rise in as they appear, menus scale up from where they open, sidebar rows ease on hover, and the send button glows and presses down.

All animations turn off when "Reduce motion" is on in macOS.

### Cool Slate

[`themes/cool-slate.json`](themes/cool-slate.json)

The original, quieter version: blue-slate dark mode, soft off-white light mode and a steel-blue accent. It changes colors only, plus a few small touches: rounded scrollbars, rows and code blocks.

## Install

1. Open a theme file above and copy its JSON.
2. In T3 Code, go to **Settings → Themes → Import theme** and paste it.

## Notes

- Built and tested on T3 Code Nightly, in dark mode (Storm). Light mode (Frost) hasn't been checked as closely.
- The CSS relies on some of the app's internal attributes and labels, such as the "Stop generation" button and the `live-tool-shine` class. A T3 Code update that renames them can switch off individual effects. The colors keep working either way.
- Themes can't run code, so the "random" working palette is a hidden selector. It steps through the palettes every 0.3 seconds while the box is idle and freezes when the agent starts working.
