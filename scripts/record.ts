// Records a README GIF for each engine theme: a mock of the T3 Code window (same data attributes the theme CSS
// targets) with the theme's real CSS, going from idle to working. Needs Google Chrome and ffmpeg.
// Usage: bun scripts/record.ts [theme-id ...] [--light]
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildTheme } from "../src/engine";
import { themes } from "../src/themes";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const W = 960, H = 440, DSF = 1, SEND_AT = 2600, END_AT = 8600;

const args = process.argv.slice(2);
const forceLight = args.includes("--light");
const ids = args.filter((a) => !a.startsWith("--"));
const picked = ids.length ? themes.filter((t) => ids.includes(t.id)) : themes;

function page(t: (typeof themes)[number], mode: "light" | "dark") {
  const built = buildTheme(t);
  const c = { ...built.colors, ...(mode !== t.appearance ? (built.variants as any)[mode] : {}) } as Record<string, string>;
  const row = (project: string, title: string, age: string, id: string) =>
    `<li data-thread-item="${id}"><div data-sidebar-row="${id}" class="row"><div class="l1"><span class="mono">${project.slice(0, 2).toUpperCase()}</span><span class="proj">${project}</span><span class="st" data-st>${age}</span></div><div class="ttl">${title}</div></div></li>`;
  return `<!doctype html><html class="${mode === "dark" ? "dark" : ""}"><head><meta charset="utf-8"><style>
:root{--background:${c.canvas}}
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{font:13px/1.45 -apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif;background:${c.canvas};color:${c.text};display:flex;overflow:hidden;-webkit-font-smoothing:antialiased}
[data-slot="sidebar"]{width:240px;background:${c.sidebar};padding:44px 8px 8px;border-right:1px solid ${c.sidebarBorder}}
ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.row{position:relative;overflow:hidden;border-radius:8px;padding:7px 10px}
[aria-current="page"]{background:${c.sidebarRowActive}}
.l1{display:flex;align-items:center;gap:6px;color:${c.sidebarMutedForeground};font-size:11.5px}
.mono{font:600 8px/1 system-ui;padding:3px;border-radius:4px;background:${c.accentSurface};color:${c.accentSurfaceForeground}}
.proj{flex:1}.ttl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:${c.sidebarForeground};margin-top:2px}
.text-info-foreground{color:${c.accent}}
main[data-workspace-area="conversation"]{flex:1;display:flex;flex-direction:column;min-width:0}
[data-chat-header]{height:40px;display:flex;align-items:center;padding:0 20px;font-weight:600;font-size:12.5px;color:${c.text}}
.messages-timeline-scroll{flex:1;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;padding:0 64px 18px}
[data-user-message-bubble]{align-self:flex-end;max-width:70%;background:${c.messageSurface};color:${c.messageForeground};padding:9px 13px;border-radius:14px}
.chat-markdown{color:${c.text}}.chat-markdown code{background:${c.codeBackground};padding:1px 5px;border-radius:5px;font-size:12px}
[data-timeline-row-kind="working"]{color:${c.textMuted};font-size:12.5px}
[data-chat-composer-form]{padding:0 64px 26px}
[data-slot="composer-host"]{position:relative;border-radius:18px;background:${c.surfaceRaised};height:96px;padding:13px 16px;color:${c.placeholder}}
[data-slot="composer-host"]::after{content:"";position:absolute;inset:0;border-radius:inherit}
.composer-tiptap{outline:none}
.btn{position:absolute;right:12px;bottom:12px;width:30px;height:30px;border-radius:50%;border:0;display:grid;place-items:center;background:${c.messageAction};color:${c.messageActionForeground}}
.btn.stop{background:${c.error}}
.btn i{width:9px;height:9px;border-radius:2px;background:currentColor;display:block}
.meta{position:absolute;right:52px;bottom:18px;font-size:12px;color:${c.textMuted}}
</style><style>${built.css}</style></head><body>
<aside data-slot="sidebar"><ul>
${row("t3code-themes", "Streak engine and new themes", "now", "a")}
${row("stacks", "Add another bot user", "2h", "b")}
${row("recall", "Redesign the daybook", "10h", "c")}
${row("crafted", "Rebuild thumbnails", "1d", "d")}
</ul></aside>
<main data-workspace-area="conversation">
<header data-chat-header>${t.name}</header>
<div class="messages-timeline-scroll" id="tl">
<div data-timeline-row-kind="message" data-message-role="user" style="display:flex;justify-content:flex-end"><div data-user-message-bubble>Can we reuse the streak for more themes?</div></div>
<div data-timeline-row-kind="message" data-message-role="assistant" class="chat-markdown">Built <code>${t.id}.json</code> from the streak engine. Import it from Settings → Themes.</div>
</div>
<form data-chat-composer-form onsubmit="return false"><div data-slot="composer-host" id="host">
<div class="composer-tiptap" id="ed">Ask anything. @ files, $ skills, / commands</div>
<span class="meta">Opus 5.5</span>
<button class="btn" type="submit" id="btn" aria-label="Send message"><span>↑</span></button>
</div></form></main>
<script>
document.querySelector('[data-sidebar-row="a"]').setAttribute('aria-current','page');
window.send=()=>{
  const tl=document.getElementById('tl');
  tl.insertAdjacentHTML('beforeend','<div data-timeline-row-kind="message" data-message-role="user" style="display:flex;justify-content:flex-end"><div data-user-message-bubble>Make the streak pick a new palette each send</div></div>');
  setTimeout(()=>tl.insertAdjacentHTML('beforeend','<div data-timeline-row-kind="working">Working for 2s</div>'),350);
  const b=document.getElementById('btn');b.setAttribute('aria-label','Stop generation');b.type='button';b.className='btn stop';b.innerHTML='<i></i>';
  const st=document.querySelector('[data-sidebar-row="a"] [data-st]');st.className='st inline-flex items-center gap-1 font-medium text-info-foreground';st.textContent='Working 2s';
  const st2=document.querySelector('[data-sidebar-row="c"] [data-st]');st2.className='st inline-flex items-center gap-1 font-medium text-info-foreground';st2.textContent='Working 6m';
};
</script></body></html>`;
}

class Cdp {
  ws: WebSocket; id = 0; pending = new Map<number, (v: any) => void>(); handlers: ((m: any) => void)[] = [];
  constructor(ws: WebSocket) {
    this.ws = ws;
    ws.onmessage = (e) => {
      const m = JSON.parse(String(e.data));
      if (m.id && this.pending.has(m.id)) { this.pending.get(m.id)!(m.result ?? m); this.pending.delete(m.id); }
      else this.handlers.forEach((h) => h(m));
    };
  }
  send(method: string, params: any = {}, sessionId?: string): Promise<any> {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((r) => this.pending.set(id, r));
  }
}

async function record(t: (typeof themes)[number], mode: "light" | "dark", out: string) {
  const dir = await mkdtemp(join(tmpdir(), `rec-${t.id}-`));
  const html = join(dir, "page.html");
  await Bun.write(html, page(t, mode));
  const port = 9300 + Math.floor(Math.random() * 500);
  const chrome = Bun.spawn([CHROME, "--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${dir}/profile`, "--no-first-run", "--hide-scrollbars", "--force-color-profile=srgb", "about:blank"], { stderr: "ignore", stdout: "ignore" });
  try {
    let ver: any;
    for (let i = 0; i < 50 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); } catch { await Bun.sleep(100); } }
    const ws = new WebSocket(ver.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    const cdp = new Cdp(ws);
    const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
    const { sessionId: s } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: DSF, mobile: false }, s);
    await cdp.send("Page.enable", {}, s);
    await cdp.send("Page.navigate", { url: `file://${html}` }, s);
    await Bun.sleep(600);
    const frames: { ts: number; file: string }[] = [];
    cdp.handlers.push(async (m) => {
      if (m.method !== "Page.screencastFrame" || m.sessionId !== s) return;
      const file = join(dir, `f${String(frames.length).padStart(4, "0")}.png`);
      frames.push({ ts: m.params.metadata.timestamp, file });
      Bun.write(file, Buffer.from(m.params.data, "base64"));
      cdp.send("Page.screencastFrameAck", { sessionId: m.params.sessionId }, s);
    });
    await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1, maxWidth: W * DSF, maxHeight: H * DSF }, s);
    await Bun.sleep(SEND_AT);
    await cdp.send("Runtime.evaluate", { expression: "send()" }, s);
    await Bun.sleep(END_AT - SEND_AT);
    await cdp.send("Page.stopScreencast", {}, s);
    await Bun.sleep(300);
    // concat list with each frame's real duration
    const lines = frames.map((f, i) => `file '${f.file}'\nduration ${Math.max(0.001, (frames[i + 1]?.ts ?? f.ts + 0.04) - f.ts).toFixed(4)}`);
    lines.push(`file '${frames.at(-1)!.file}'`);
    await Bun.write(join(dir, "list.txt"), lines.join("\n"));
    const ff = Bun.spawnSync(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", join(dir, "list.txt"), "-vf", `fps=24,scale=${W}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=256:stats_mode=full[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle`, "-loop", "0", out]);
    if (ff.exitCode) throw new Error(`ffmpeg failed: ${ff.stderr}`);
    console.log(`${out}  ${frames.length} frames, ${((await Bun.file(out).size) / 1e6).toFixed(1)} MB`);
    ws.close();
  } finally {
    chrome.kill();
    await chrome.exited;
    await rm(dir, { recursive: true, force: true });
  }
}

for (const t of picked) {
  const mode = forceLight ? "light" : t.appearance;
  await record(t, mode, `media/${t.id}${forceLight && t.appearance !== "light" ? "-light" : ""}.gif`);
}
