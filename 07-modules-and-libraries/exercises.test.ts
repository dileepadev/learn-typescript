// 07-modules-and-libraries/exercises.test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

test("pathLength", () => {
    const points = [
        { x: 0, y: 0 },
        { x: 3, y: 4 },
        { x: 3, y: 10 },
    ];
    assert.equal(answers.pathLength(points), 11);
    assert.equal(answers.pathLength([]), 0);
});

test("baseName", () => {
    assert.equal(answers.baseName("photos/cat.png"), "cat");
    assert.equal(answers.baseName("README"), "README");
});

test("parseProduct", () => {
    assert.deepEqual(answers.parseProduct('{"name": "Pen", "price": 1.5}'), { name: "Pen", price: 1.5 });

    // Checking a valid product first means "Not implemented yet" cannot pass as a real rejection.
    assert.throws(() => answers.parseProduct('{"name": "Pen", "price": -1}'));
    assert.throws(() => answers.parseProduct('{"price": 1.5}'));
    assert.throws(() => answers.parseProduct("not json"));
});
