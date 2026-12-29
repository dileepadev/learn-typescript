// 05-file-handling/solutions.ts

import { open, readFile, writeFile } from "node:fs/promises";

export async function countLines(filePath: string): Promise<number> {
    const text = await readFile(filePath, "utf8");
    return text.split("\n").filter((line) => line.trim() !== "").length;
}

export async function appendNumber(filePath: string, value: number): Promise<void> {
    let numbers: number[] = [];

    try {
        numbers = JSON.parse(await readFile(filePath, "utf8"));
    } catch (error) {
        // Only a missing file is expected. Anything else is a real problem.
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }

    numbers.push(value);
    await writeFile(filePath, JSON.stringify(numbers));
}

export async function isPng(filePath: string): Promise<boolean> {
    const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const file = await open(filePath, "r");

    try {
        // Eight bytes are enough, however large the file is.
        const start = Buffer.alloc(signature.length);
        await file.read(start, 0, start.length, 0);
        return start.equals(signature);
    } finally {
        await file.close();
    }
}
