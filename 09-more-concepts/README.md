# Lesson 9: More Concepts

## Introduction

In this lesson, we will look at other features you will often meet in TypeScript code.

## Topics Covered

Open the files in this order.

### [enums.ts](enums.ts)

1. **Enums**: Numeric and string enums.
2. **Alternatives**: Literal unions and types derived from arrays.

### [async-await.ts](async-await.ts)

1. **Promises, `async`, and `await`**: Values that arrive later.
2. **Running Together**: `Promise.all`, `Promise.allSettled`, and `Promise.race`.

### [iterators-and-generators.ts](iterators-and-generators.ts)

1. **Generators**: Producing values one at a time.
2. **Iterables**: Making your own objects work with `for...of`.
3. **Async Generators**: Looping with `for await`.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 09

# Or run one file
npx ts-node 09-more-concepts/enums.ts
```

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Waiting one by one for no reason.** If the tasks do not depend on each other, start them together with `Promise.all`.
- **Using `forEach` with an async function.** `forEach` does not wait. Use `for...of` with `await`, or `Promise.all`.
- **Ignoring a promise that can fail.** An error that nobody handles stops a Node.js program.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

What does this print?

```ts
async function load(): Promise<void> {
    console.log("B");
    await null;
    console.log("D");
}

console.log("A");
load();
console.log("C");
```

<details>
<summary>Answer</summary>

```text
A
B
C
D
```

An async function runs normally until its first `await`. Then the code after the call continues, and the rest of the function runs later.

</details>

### Question 2

What does this print?

```ts
function* countTo(limit: number): Generator<number> {
    for (let i = 1; i <= limit; i++) yield i;
}

const numbers = countTo(3);
console.log([...numbers].length);
console.log([...numbers].length);
```

<details>
<summary>Answer</summary>

```text
3
0
```

A generator can be used only once. Call `countTo(3)` again to start over.

</details>

### Question 3

What does this print?

```ts
enum Level {
    Low,
    High,
}

console.log(Level.High, Level[0]);
```

<details>
<summary>Answer</summary>

```text
1 Low
```

Numeric enums count from 0, and they also work in reverse, from the number to the name.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 09
```

<details>
<summary>Hints</summary>

- `nextLight`: A `Record<Light, Light>` can hold the answer for each light, with no `if` at all.
- `mapAsync`: `items.map(action)` gives you an array of promises. One function turns that into a promise of an array.
- `range`: A `for` loop with a `yield` inside.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[← Lesson 8: Algorithms](../08-algorithms/README.md) | [All lessons](../README.md) | [Final Project →](../10-final-project/README.md)
