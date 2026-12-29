// 06-error-handling/exercises.test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

test("parseJsonOr", () => {
    assert.deepEqual(answers.parseJsonOr('{"a": 1}', null), { a: 1 });
    assert.equal(answers.parseJsonOr("{oops", "fallback"), "fallback");
});

test("attempt", () => {
    assert.deepEqual(answers.attempt(() => 5), { ok: true, value: 5 });
    assert.deepEqual(
        answers.attempt(() => {
            throw new Error("broken");
        }),
        { ok: false, error: "broken" },
    );
    assert.deepEqual(
        answers.attempt(() => {
            throw "text";
        }),
        { ok: false, error: "text" },
    );
});

test("retry returns the first success", async () => {
    let calls = 0;
    const value = await answers.retry(async () => {
        calls++;
        if (calls < 3) throw new Error("not yet");
        return "done";
    }, 5);
    assert.equal(value, "done");
    assert.equal(calls, 3);
});

test("retry throws the last error", async () => {
    let calls = 0;
    const failing = async (): Promise<never> => {
        calls++;
        throw new Error(`failure ${calls}`);
    };
    await assert.rejects(() => answers.retry(failing, 2), { message: "failure 2" });
    assert.equal(calls, 2);
});
