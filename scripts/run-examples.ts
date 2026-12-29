// scripts/run-examples.ts
//
// Runs every example, or only one lesson's examples:
//   npm start
//   npm start -- 02

import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import path from "node:path";
import { findLessons } from "./lessons";

const notExamples = /^(exercises|solutions)\.js$|\.test\.js$/;

for (const lesson of findLessons(process.argv[2] ?? "")) {
    const examples = readdirSync(lesson)
        .filter((file) => file.endsWith(".js") && !notExamples.test(file))
        .sort();

    for (const file of examples) {
        console.log(`\n=== ${path.basename(lesson)}/${file.replace(/\.js$/, ".ts")} ===`);
        const result = spawnSync(process.execPath, [path.join(lesson, file)], { stdio: "inherit" });

        if (result.status !== 0) {
            console.error(`${file} failed.`);
            process.exit(1);
        }
    }
}
