// scripts/lessons.ts

import { readdirSync } from "node:fs";
import path from "node:path";

// The compiled copy of the repository, i.e. the dist folder.
const distRoot = path.join(__dirname, "..");

// Returns the compiled lesson folders whose names start with the given prefix.
// "02" and "2" match "02-data-structures"; an empty prefix matches every lesson.
export function findLessons(prefix: string): string[] {
    const start = /^\d$/.test(prefix) ? `0${prefix}` : prefix;
    const lessons = readdirSync(distRoot)
        .filter((name) => /^\d{2}-/.test(name) && name.startsWith(start))
        .sort();

    if (lessons.length === 0) {
        console.error(`No lesson matches "${prefix}". Try a number such as 02.`);
        process.exit(1);
    }

    return lessons.map((name) => path.join(distRoot, name));
}
