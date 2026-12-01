// Verifica que globals.css refleje los tokens de orchestrator/design-tokens.json y que el CSS respete las reglas tipográficas.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const tokens = JSON.parse(readFileSync("orchestrator/design-tokens.json", "utf8"));
const css = readFileSync("src/app/globals.css", "utf8");
const errors = [];

for (const [id, m] of Object.entries(tokens.moods)) {
  const start = css.indexOf(`[data-mood="${id}"]`);
  const end = start === -1 ? -1 : css.indexOf("}", start);
  if (start === -1 || end === -1) {
    errors.push(`Falta bloque de mood ${id}`);
    continue;
  }
  const block = css.slice(start, end).toLowerCase();
  for (const key of ["bg", "bg2", "mid", "ink", "accent", "accent2", "accentText", "glow"]) {
    if (m[key] && !block.includes(m[key].toLowerCase())) errors.push(`${id}.${key} (${m[key]}) no está en globals.css`);
  }
}
for (const f of tokens.fibonacci) {
  if (!css.includes(`--s-${f}:`)) errors.push(`Falta --s-${f}`);
}
const sizes = Object.keys(tokens.typeScale.steps);
if (sizes.length !== 9) errors.push(`Se esperaban 9 tamaños y hay ${sizes.length}`);
for (const k of sizes) {
  if (!css.includes(`--fs-${k}:`)) errors.push(`Falta --fs-${k}`);
}
for (const d of tokens.durationsMs) {
  if (!css.includes(`${d}ms`)) errors.push(`Falta duración ${d}ms`);
}
for (const [role, family] of Object.entries(tokens.fonts)) {
  if (!css.includes(`--f-${role}:`)) errors.push(`Falta --f-${role} (${family})`);
}
if (Object.keys(tokens.fonts).length > 3) errors.push("Más de 3 familias en los tokens");
for (const f of tokens.fixed.clubRojo) {
  if (!css.toLowerCase().includes(f.toLowerCase())) errors.push(`Falta el color fijo ${f}`);
}

// Reglas de CSS: font-size solo con --fs-*, familias solo con --f-*, mayúsculas solo donde toca, sin hex suelto.
const UPPER_OK = new Set([
  "src/app/globals.css",
  "src/components/nav/SiteNav.module.css",
  "src/components/motion/Marquee.module.css",
  "src/components/motion/CornerMeta.module.css",
  "src/components/sections/Hero.module.css",
  "src/components/sections/Projects.module.css",
  "src/components/sections/ProjectCase.module.css",
]);
function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".css") ? [p] : [];
  });
}
const SIZE = /^var\(--fs-(mast|num|display|head|lead|body|byline|nav|small)\)$/;
const FAMILY = /^(var\(--f-(head|serif|sans)\)|inherit)$/;
for (const file of walk("src")) {
  const rel = file.replaceAll("\\", "/");
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/^\s*font-size:\s*([^;]+);/gm)) {
    if (!SIZE.test(m[1].trim())) errors.push(`${rel}: font-size fuera de los tokens (${m[1].trim()})`);
  }
  for (const m of text.matchAll(/^\s*font-family:\s*([^;]+);/gm)) {
    if (!FAMILY.test(m[1].trim())) errors.push(`${rel}: font-family suelta (${m[1].trim()})`);
  }
  if (/text-transform:\s*uppercase/.test(text) && !UPPER_OK.has(rel)) errors.push(`${rel}: mayúsculas fuera de los lugares permitidos`);
  if (rel !== "src/app/globals.css" && /#[0-9a-fA-F]{3,8}\b/.test(text.replace(/url\([^)]*\)/g, ""))) {
    errors.push(`${rel}: color hex suelto (usa variables)`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("tokens:check OK");
