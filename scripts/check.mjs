import { readFile, access } from "node:fs/promises";
import { projects } from "../js/data.js";
const html = await readFile("index.html", "utf8");
const script = await readFile("js/script.js", "utf8");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
if (ids.length !== new Set(ids).size) throw new Error("Duplicate HTML IDs");
for (const match of script.matchAll(/\$\("([^"]+)"\)/g)) if (!ids.includes(match[1])) throw new Error(`Missing HTML ID: ${match[1]}`);
for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
  if (/^(https?:|data:)/.test(match[1])) continue;
  await access(match[1]);
}
for (const project of projects) await access(project.image);
if (/\son\w+\s*=/.test(html)) throw new Error("Unexpected inline event handler");
console.log(`Checked ${ids.length} unique IDs, script references, local assets, and project images.`);
