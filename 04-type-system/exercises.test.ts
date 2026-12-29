// 04-type-system/exercises.test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

test("area", () => {
    assert.equal(answers.area({ kind: "rectangle", width: 3, height: 4 }), 12);
    assert.equal(answers.area({ kind: "circle", radius: 2 }), Math.PI * 4);
});

test("groupBy", () => {
    const groups = answers.groupBy(["apple", "avocado", "banana"], (word) => word[0]);
    assert.deepEqual(groups, { a: ["apple", "avocado"], b: ["banana"] });
    assert.deepEqual(answers.groupBy([], () => "x"), {});
    assert.deepEqual(answers.groupBy([1], () => "constructor").constructor, [1]);
});

test("pick", () => {
    const user = { id: 1, name: "Sara", email: "sara@example.com" };
    assert.deepEqual(answers.pick(user, ["id", "name"]), { id: 1, name: "Sara" });
});

test("hasName", () => {
    assert.equal(answers.hasName({ name: "Sara" }), true);
    assert.equal(answers.hasName({ name: 5 }), false);
    assert.equal(answers.hasName({}), false);
    assert.equal(answers.hasName(null), false);
    assert.equal(answers.hasName("name"), false);
});
