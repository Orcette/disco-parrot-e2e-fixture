import { spawnSync } from "node:child_process";
const run = spawnSync(process.execPath, ["--test", "--test-reporter=junit", "--test-reporter-destination=accept-and-continue/accept-report.xml", ...process.argv.slice(2), "accept-and-continue/**/*.test.mjs"], { stdio: "inherit" });
process.exit(run.status ?? 1);
