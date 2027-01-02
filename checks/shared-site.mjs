import { readFileSync } from "node:fs";

const page = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const answer = await fetch("https://shared-test-site.invalid/roster", { method: "PUT", headers: { "content-type": "text/html" }, body: page });
if (!answer.ok) throw new Error(`The shared test site answered ${answer.status}.`);
console.log("The change is on the shared test site.");
