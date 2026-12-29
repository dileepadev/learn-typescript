// 08-algorithms/exercises.test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

test("sortNumbers", () => {
    const numbers = [10, 9, -1, 9, 100];
    assert.deepEqual(answers.sortNumbers(numbers), [-1, 9, 9, 10, 100]);
    assert.deepEqual(numbers, [10, 9, -1, 9, 100]);
    assert.deepEqual(answers.sortNumbers([]), []);
});

test("firstIndexOf", () => {
    assert.equal(answers.firstIndexOf([1, 3, 3, 3, 8], 3), 1);
    assert.equal(answers.firstIndexOf([1, 3, 8], 8), 2);
    assert.equal(answers.firstIndexOf([1, 3, 8], 4), -1);
    assert.equal(answers.firstIndexOf([1, 3, 8], 9), -1);
    assert.equal(answers.firstIndexOf([], 1), -1);
});

test("twoSum", () => {
    assert.deepEqual(answers.twoSum([2, 7, 11, 15], 9), [0, 1]);
    assert.deepEqual(answers.twoSum([3, 3], 6), [0, 1]);
    assert.equal(answers.twoSum([3, 4], 6), null);
});
