// 05-file-handling/binary-files.ts

import { createReadStream, createWriteStream } from "node:fs";
import { mkdtemp, open, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pipeline } from "node:stream/promises";

async function main(): Promise<void> {
    const folder = await mkdtemp(path.join(os.tmpdir(), "learn-typescript-"));

    try {
        // 1. A Buffer is a list of bytes, each from 0 to 255
        const bytes = Buffer.from([72, 105, 33]);
        console.log("bytes:", bytes, "as text:", bytes.toString("utf8"));
        console.log("as hex:", bytes.toString("hex"), "as base64:", bytes.toString("base64"));

        // 2. Characters and bytes are not the same thing
        const word = "café";
        console.log("characters:", word.length, "bytes:", Buffer.byteLength(word)); // 4 and 5

        // 3. Writing and reading a binary file
        const bytesPath = path.join(folder, "bytes.bin");
        await writeFile(bytesPath, bytes);
        const readBack: Buffer = await readFile(bytesPath); // no encoding, so a Buffer
        console.log("same content:", readBack.equals(bytes));

        // 4. Storing numbers in a fixed layout
        // Each record is 6 bytes: a 2-byte id, then a 4-byte score.
        // LE means little-endian: the smallest byte comes first.
        const recordSize = 6;
        const records = [
            { id: 1, score: 9.5 },
            { id: 2, score: 7.25 },
        ];
        const buffer = Buffer.alloc(records.length * recordSize);

        records.forEach((record, index) => {
            buffer.writeUInt16LE(record.id, index * recordSize);
            buffer.writeFloatLE(record.score, index * recordSize + 2);
        });

        const recordsPath = path.join(folder, "records.bin");
        await writeFile(recordsPath, buffer);

        // 5. Reading only part of a file
        // The second record starts at byte 6, so the first one is skipped.
        const file = await open(recordsPath, "r");

        try {
            const chunk = Buffer.alloc(recordSize);
            await file.read(chunk, 0, recordSize, recordSize);
            console.log("second record:", chunk.readUInt16LE(0), chunk.readFloatLE(2));
        } finally {
            await file.close();
        }

        // 6. Copying with streams moves a file in small pieces
        const copyPath = path.join(folder, "copy.bin");
        await pipeline(createReadStream(recordsPath), createWriteStream(copyPath));
        console.log("copied bytes:", (await readFile(copyPath)).length);
    } finally {
        await rm(folder, { recursive: true });
    }
}

main();
