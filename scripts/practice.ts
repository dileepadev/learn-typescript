// scripts/practice.ts
//
// Checks your answers in exercises.ts, for every lesson or only one:
//   npm run practice
//   npm run practice -- 02

import { spawnSync } from "node:child_process";
import path from "node:path";
import { findLessons } from "./lessons";

const testFiles = findLessons(process.argv[2] ?? "").map((lesson) => path.join(lesson, "exercises.test.js"));

// The tests check solutions.ts unless PRACTICE is set.
const result = spawnSync(process.execPath, ["--test", ...testFiles], {
    stdio: "inherit",
    env: { ...process.env, PRACTICE: "1" },
});

process.exit(result.status ?? 1);
