// 02-data-structures/exercises.test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

test("average", () => {
    assert.equal(answers.average([2, 4, 9]), 5);
    assert.equal(answers.average([]), 0);
});

test("countWords", () => {
    const counts = answers.countWords("The cat  and the dog");
    assert.equal(counts.get("the"), 2);
    assert.equal(counts.get("cat"), 1);
    assert.equal(counts.size, 4);
    assert.equal(answers.countWords("").size, 0);
});

test("intersection", () => {
    assert.deepEqual(answers.intersection([3, 1, 3, 2], [2, 3, 5]), [3, 2]);
    assert.deepEqual(answers.intersection([1], [2]), []);
});

test("swap", () => {
    assert.deepEqual(answers.swap(["age", 28]), [28, "age"]);
});
