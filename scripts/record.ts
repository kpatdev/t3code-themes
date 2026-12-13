// Records a README GIF for each engine theme: a mock of the T3 Code window (same data attributes the theme CSS
// targets) with the theme's real CSS, going from idle to working. Needs Google Chrome and ffmpeg.
// --effects records the longer demo instead (draft, send, approval, finish, send, fail) to media/<id>-effects.gif.
// Usage: bun scripts/record.ts [theme-id ...] [--light] [--effects]
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { themes } from "../src/themes";
import { page } from "./mock";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const W = 960, H = 440, DSF = 1;

const args = process.argv.slice(2);
const forceLight = args.includes("--light");
const effects = args.includes("--effects");
// [ms from start, page call]; the recording ends at the last entry
const SCRIPT: [number, string][] = effects
  ? [[900, "draft()"], [3600, "send()"], [6400, "approve()"], [9400, "resolve()"], [11600, "finish()"], [14400, "send()"], [16600, "fail()"], [21000, ""]]
  : [[2600, "send()"], [8600, ""]];
const ids = args.filter((a) => !a.startsWith("--"));
const picked = ids.length ? themes.filter((t) => ids.includes(t.id)) : themes;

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
    await cdp.send("Emulation.setFocusEmulationEnabled", { enabled: true }, s);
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
    let at = 0;
    for (const [ms, call] of SCRIPT) {
      await Bun.sleep(ms - at);
      at = ms;
      if (call) await cdp.send("Runtime.evaluate", { expression: call }, s);
    }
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
  await record(t, mode, `media/${t.id}${forceLight && t.appearance !== "light" ? "-light" : ""}${effects ? "-effects" : ""}.gif`);
}
