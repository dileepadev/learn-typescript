// 10-final-project/exercises.test.ts

import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import * as exercises from "./exercises";
import { InputError, usage, type Expense } from "./lib/expense";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

const folder = mkdtempSync(path.join(os.tmpdir(), "learn-typescript-"));
after(() => rmSync(folder, { recursive: true }));

const expenses: Expense[] = [
    { id: 1, cents: 300, category: "transport", note: "Bus" },
    { id: 2, cents: 450, category: "food", note: "Lunch" },
    { id: 3, cents: 800, category: "food", note: "" },
];

test("parseAmount", () => {
    assert.equal(answers.parseAmount("4.5"), 450);
    assert.equal(answers.parseAmount("12"), 1200);
    assert.equal(answers.parseAmount("4.35"), 435);

    for (const text of ["", "abc", "-5", "0", "1.234", "1e3"]) {
        assert.throws(() => answers.parseAmount(text), InputError, `"${text}" should throw an InputError`);
    }
});

test("formatMoney", () => {
    assert.equal(answers.formatMoney(1205), "$12.05");
    assert.equal(answers.formatMoney(5), "$0.05");
});

test("isCategory", () => {
    assert.equal(answers.isCategory("food"), true);
    assert.equal(answers.isCategory("Food"), false);
    assert.equal(answers.isCategory(""), false);
});

test("totalsByCategory", () => {
    const totals = answers.totalsByCategory(expenses);
    assert.equal(totals.get("food"), 1250);
    assert.equal(totals.get("transport"), 300);
    assert.equal(totals.size, 2);
});

test("formatReport", () => {
    assert.equal(
        answers.formatReport(expenses),
        ["food            $12.50", "transport        $3.00", "Total           $15.50"].join("\n"),
    );
    assert.equal(answers.formatReport([]), "No expenses yet.");
});

test("saveExpenses and loadExpenses", async () => {
    const filePath = path.join(folder, "round-trip.json");
    assert.deepEqual(await answers.loadExpenses(filePath), []);
    await answers.saveExpenses(filePath, expenses);
    assert.deepEqual(await answers.loadExpenses(filePath), expenses);
});

test("loadExpenses rejects a broken file", async () => {
    const filePath = path.join(folder, "broken.json");
    writeFileSync(filePath, "[]");
    assert.deepEqual(await answers.loadExpenses(filePath), []);

    for (const content of ["not json", '[{"id": 1, "cents": "free"}]']) {
        writeFileSync(filePath, content);
        await assert.rejects(answers.loadExpenses(filePath));
    }
});

test("runCommand", async () => {
    const filePath = path.join(folder, "commands.json");
    const run = (...args: string[]): Promise<string> => answers.runCommand(args, filePath);

    assert.equal(await run(), usage);
    assert.equal(await run("list"), "No expenses yet.");
    assert.equal(await run("add", "4.50", "food", "Lunch", "with", "Ravi"), "Added #1: $4.50 for food");
    assert.equal(await run("add", "3", "transport"), "Added #2: $3.00 for transport");
    assert.equal(await run("list"), "#1 $4.50 food Lunch with Ravi\n#2 $3.00 transport");
    assert.equal(await run("remove", "1"), "Removed #1");
    assert.equal(await run("report"), "transport        $3.00\nTotal            $3.00");

    await assert.rejects(run("add", "4.50", "pizza"), InputError);
    await assert.rejects(run("add"), InputError);
    await assert.rejects(run("remove", "1"), InputError);
    assert.equal(await run("list"), "#2 $3.00 transport");
});
