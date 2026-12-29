// 05-file-handling/text-files.ts

import { createReadStream, existsSync, readFileSync, writeFileSync } from "node:fs";
import { appendFile, mkdtemp, readFile, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";

interface Settings {
    theme: string;
    fontSize: number;
}

async function main(): Promise<void> {
    // The examples work in a temporary folder, which is removed at the end.
    const folder = await mkdtemp(path.join(os.tmpdir(), "learn-typescript-"));

    try {
        // 1. Writing and reading text
        // path.join uses the right separator for each operating system.
        const notesPath = path.join(folder, "notes.txt");
        await writeFile(notesPath, "First line\n", "utf8"); // creates or replaces the file
        await appendFile(notesPath, "Second line\nThird line\n", "utf8"); // adds to the end

        // With an encoding you get a string. Without one you get a Buffer.
        const notes: string = await readFile(notesPath, "utf8");
        console.log("notes:", notes.trimEnd().split("\n"));

        // 2. Synchronous versions
        // They block the whole program, so use them only in small scripts.
        const syncPath = path.join(folder, "sync.txt");
        writeFileSync(syncPath, "Written synchronously");
        console.log("sync:", readFileSync(syncPath, "utf8"));

        // 3. Reading line by line, without loading the whole file into memory
        const lines = createInterface({ input: createReadStream(notesPath), crlfDelay: Infinity });
        let lineNumber = 0;

        for await (const line of lines) {
            lineNumber++;
            console.log(`line ${lineNumber}: ${line}`);
        }

        // 4. JSON files
        const settingsPath = path.join(folder, "settings.json");
        const settings: Settings = { theme: "dark", fontSize: 14 };
        await writeFile(settingsPath, JSON.stringify(settings, null, 2));

        // JSON.parse returns 'any', so this type is a promise you make to the
        // compiler. Lesson 7 shows how to check the data for real.
        const loaded: Settings = JSON.parse(await readFile(settingsPath, "utf8"));
        console.log("settings:", loaded.theme, loaded.fontSize);

        // 5. File information, renaming and listing
        const info = await stat(notesPath);
        console.log("size in bytes:", info.size, "is a file:", info.isFile());

        await rename(syncPath, path.join(folder, "renamed.txt"));
        console.log("sync.txt exists:", existsSync(syncPath));
        console.log("files:", (await readdir(folder)).sort());

        // 6. A missing file throws an error with a code
        try {
            await readFile(path.join(folder, "missing.txt"), "utf8");
        } catch (error) {
            console.log("error code:", (error as NodeJS.ErrnoException).code); // ENOENT
        }
    } finally {
        await rm(folder, { recursive: true });
    }
}

main();
