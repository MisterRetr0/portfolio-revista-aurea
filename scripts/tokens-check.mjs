// Verifica que globals.css refleje los tokens básicos de orchestrator/design-tokens.json
import { readFileSync } from "node:fs";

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
  for (const key of ["bg", "ink", "accent", "accent2", "accentText"]) {
    if (m[key] && !block.includes(m[key].toLowerCase())) errors.push(`${id}.${key} (${m[key]}) no está en globals.css`);
  }
}
for (const f of tokens.fibonacci) {
  if (!css.includes(`--s-${f}:`)) errors.push(`Falta --s-${f}`);
}
for (const k of Object.keys(tokens.typeScale.steps)) {
  if (!css.includes(`--t-${k}:`)) errors.push(`Falta --t-${k}`);
}
for (const d of tokens.durationsMs) {
  if (!css.includes(`${d}ms`)) errors.push(`Falta duración ${d}ms`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("tokens:check OK");
