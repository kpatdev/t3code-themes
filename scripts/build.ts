// Builds every engine theme in src/themes into themes/<id>.json, plus a plain version (no streak or glows) as themes/<id>-plain.json.
import { buildTheme, type ThemeDef } from "../src/engine";
import { themes } from "../src/themes";

const REQUIRED = ["sel", "thumb", "thumb-hover", "link", "accent", "glow", "drift", "focus-glow", "focus-glow-hi", "rest-shadow", "pop", "pop-shadow", "header", "send-glow", "grain", "shim-base", "shim-hi", "shim-info", "shim-info-hi"];

function check(t: ThemeDef) {
  for (const mode of ["light", "dark"] as const)
    for (const k of REQUIRED) if (!(k in t.tokens[mode])) throw new Error(`${t.id}: missing ${mode} token --cs-${k}`);
}

for (const t of themes) {
  check(t);
  for (const plain of [false, true]) {
    const out = buildTheme(t, { plain });
    await Bun.write(`themes/${out.id}.json`, JSON.stringify(out, null, 2) + "\n");
    console.log(`themes/${out.id}.json  css ${out.css.length} chars${plain ? "" : `, ${t.palettes.length} palettes`}`);
  }
}
