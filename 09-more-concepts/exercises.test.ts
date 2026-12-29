// 09-more-concepts/exercises.test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

test("nextLight", () => {
    assert.equal(answers.nextLight("green"), "yellow");
    assert.equal(answers.nextLight("yellow"), "red");
    assert.equal(answers.nextLight("red"), "green");
});

test("mapAsync", async () => {
    let running = 0;
    let mostAtOnce = 0;

    const results = await answers.mapAsync([15, 5, 10], async (delay) => {
        running++;
        mostAtOnce = Math.max(mostAtOnce, running);
        await new Promise((resolve) => setTimeout(resolve, delay));
        running--;
        return delay * 2;
    });

    assert.deepEqual(results, [30, 10, 20]);
    assert.equal(mostAtOnce, 3);
});

test("range", () => {
    assert.deepEqual([...answers.range(0, 3)], [0, 1, 2]);
    assert.deepEqual([...answers.range(1, 10, 4)], [1, 5, 9]);
    assert.deepEqual([...answers.range(5, 5)], []);
});
