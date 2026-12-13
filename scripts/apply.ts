// Installs a built theme into the local T3 Code themes folder, which the app watches, for live testing.
// Usage: bun scripts/apply.ts <theme-id>   (then pick it in Settings → Themes if it isn't the current one)
import { homedir } from "node:os";

const id = process.argv[2];
if (!id) throw new Error("usage: bun scripts/apply.ts <theme-id>");
const { id: _id, description: _d, ...installed } = await Bun.file(`themes/${id}.json`).json();
const dest = `${process.env.T3_THEMES_DIR ?? `${homedir()}/.t3/userdata/themes`}/${id}.json`;
await Bun.write(dest, JSON.stringify(installed, null, 2) + "\n");
console.log(`installed ${dest}`);
