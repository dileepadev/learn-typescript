// 01-basic-concepts/exercises.test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

test("celsiusToFahrenheit", () => {
    assert.equal(answers.celsiusToFahrenheit(0), 32);
    assert.equal(answers.celsiusToFahrenheit(100), 212);
    assert.equal(answers.celsiusToFahrenheit(-40), -40);
});

test("fizzBuzz", () => {
    assert.equal(answers.fizzBuzz(9), "Fizz");
    assert.equal(answers.fizzBuzz(10), "Buzz");
    assert.equal(answers.fizzBuzz(30), "FizzBuzz");
    assert.equal(answers.fizzBuzz(7), "7");
});

test("countVowels", () => {
    assert.equal(answers.countVowels("TypeScript"), 2);
    assert.equal(answers.countVowels("AEIOU"), 5);
    assert.equal(answers.countVowels(""), 0);
});

test("createMultiplier", () => {
    const triple = answers.createMultiplier(3);
    const half = answers.createMultiplier(0.5);
    assert.equal(triple(4), 12);
    assert.equal(half(10), 5);
});

test("introduce", () => {
    assert.equal(answers.introduce({ name: "Sara", address: { city: "Galle" } }), "Sara from Galle");
    assert.equal(answers.introduce({ name: "Sara", address: {} }), "Sara from an unknown city");
    assert.equal(answers.introduce({ name: "Sara" }), "Sara from an unknown city");
});
