import { spawnSync } from "node:child_process";
const run = spawnSync(process.execPath, ["--test", "--test-reporter=junit", "--test-reporter-destination=iwd-one/report.xml", ...process.argv.slice(2), "iwd-one/**/*.test.mjs"], { stdio: "inherit" });
process.exit(run.status ?? 1);
