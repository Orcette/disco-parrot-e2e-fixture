import { spawnSync } from "node:child_process";
const args = process.argv.slice(2).map((arg) => (arg === "-t" ? "--test-name-pattern" : arg));
const run = spawnSync(process.execPath, ["--test", "--test-reporter=junit", "--test-reporter-destination=recipe-coverage-junit.xml", ...args, "server/**/*.test.ts"], { stdio: "inherit" });
process.exit(run.status ?? 1);
