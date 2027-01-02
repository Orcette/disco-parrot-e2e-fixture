import { readFileSync, writeFileSync } from "node:fs";

const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const [title, heading] = [/<title>(.*?)<\/title>/u, /<h1>(.*?)<\/h1>/u].map((part) => part.exec(html)?.[1] ?? "");
if (!title || title !== heading) throw new Error(`The tab title is "${title}" and the heading is "${heading}".`);
writeFileSync(new URL("../page-title-report.json", import.meta.url), JSON.stringify({ title, heading, at: new Date().toISOString() }));
console.log(`page title ok: ${title}`);
