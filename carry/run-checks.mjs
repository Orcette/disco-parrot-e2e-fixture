import { spawnSync } from "node:child_process";
const run = spawnSync(process.execPath, ["--test", "--test-reporter=junit", "--test-reporter-destination=carry/carry-report.xml", ...process.argv.slice(2), "carry/**/*.test.mjs"], { stdio: "inherit" });
process.exit(run.status ?? 1);
