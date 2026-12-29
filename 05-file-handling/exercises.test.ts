// 05-file-handling/exercises.test.ts

import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

const folder = mkdtempSync(path.join(os.tmpdir(), "learn-typescript-"));
after(() => rmSync(folder, { recursive: true }));

test("countLines", async () => {
    const filePath = path.join(folder, "lines.txt");
    writeFileSync(filePath, "one\n\ntwo\n   \nthree\n");
    assert.equal(await answers.countLines(filePath), 3);
});

test("appendNumber", async () => {
    const filePath = path.join(folder, "numbers.json");
    await answers.appendNumber(filePath, 1);
    await answers.appendNumber(filePath, 2);
    assert.deepEqual(JSON.parse(readFileSync(filePath, "utf8")), [1, 2]);
});

test("isPng", async () => {
    const png = path.join(folder, "image.png");
    const text = path.join(folder, "fake.png");
    const empty = path.join(folder, "empty.png");
    writeFileSync(png, Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]));
    writeFileSync(text, "This is not a PNG image.");
    writeFileSync(empty, "");
    assert.equal(await answers.isPng(png), true);
    assert.equal(await answers.isPng(text), false);
    assert.equal(await answers.isPng(empty), false);
});
