// Lists every "TODO" in the project and rewrites the checklist at the end of README.md
// (between the <!-- TODOS:START --> and <!-- TODOS:END --> markers).  Usage: npm run todos
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOTS = ["src", "app", "next.config.ts"];
const SKIP = new Set(["node_modules", ".next", "out", "screenshots", "proposal"]);
const items = [];

function walk(p) {
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const f of readdirSync(p)) if (!SKIP.has(f)) walk(join(p, f));
    return;
  }
  if (!/\.(ts|tsx|json|css|mjs)$/.test(p)) return;
  readFileSync(p, "utf8").split("\n").forEach((line, i) => {
    if (!line.includes("TODO")) return;
    let text = line.trim().replace(/^\/\/\s*|^\/\*\s*|\s*\*\/$/g, "");
    if (text.length > 160) text = text.slice(0, 157) + "…";
    items.push({ file: relative(".", p), line: i + 1, text });
  });
}
ROOTS.forEach(walk);

const byFile = new Map();
for (const it of items) {
  if (!byFile.has(it.file)) byFile.set(it.file, []);
  byFile.get(it.file).push(it);
}
let md = `_${items.length} occurrences de « TODO » dans ${byFile.size} fichiers (généré par \`npm run todos\`)._\n\n`;
for (const [file, list] of byFile) {
  md += `**${file}**\n\n`;
  for (const it of list) md += `- [ ] L${it.line} : \`${it.text.replace(/`/g, "'")}\`\n`;
  md += "\n";
}

const readme = readFileSync("README.md", "utf8");
const start = "<!-- TODOS:START -->";
const end = "<!-- TODOS:END -->";
const next = readme.includes(start)
  ? readme.slice(0, readme.indexOf(start) + start.length) + "\n\n" + md + readme.slice(readme.indexOf(end))
  : readme + `\n${start}\n\n${md}${end}\n`;
writeFileSync("README.md", next);
console.log(`${items.length} TODO in ${byFile.size} files → README.md updated`);
