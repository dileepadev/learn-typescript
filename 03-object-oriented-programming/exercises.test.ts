// 03-object-oriented-programming/exercises.test.ts

import assert from "node:assert/strict";
import { test } from "node:test";
import * as exercises from "./exercises";
import * as solutions from "./solutions";

const answers: typeof solutions = process.env.PRACTICE ? exercises : solutions;

test("createCounter", () => {
    const counter = answers.createCounter();
    assert.equal(counter.value, 0);
    counter.increment();
    counter.increment();
    assert.equal(counter.value, 2);
    counter.reset();
    assert.equal(counter.value, 0);
});

test("createRectangle and createCircle", () => {
    const rectangle = answers.createRectangle(3, 4);
    const circle = answers.createCircle(1);
    assert.equal(rectangle.area(), 12);
    assert.equal(rectangle.describe(), "rectangle: 12.0");
    assert.equal(circle.area(), Math.PI);
    assert.equal(circle.describe(), "circle: 3.1");
});

test("createAccount", () => {
    const account = answers.createAccount();
    account.deposit(100);
    account.withdraw(30);
    assert.equal(account.balance, 70);
    assert.throws(() => account.withdraw(71), Error);
    assert.throws(() => account.deposit(0), Error);
    assert.throws(() => account.withdraw(-5), Error);
    assert.equal(account.balance, 70);
});
