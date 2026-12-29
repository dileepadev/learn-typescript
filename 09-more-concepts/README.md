# Lesson 9: More Concepts

## Introduction

In this lesson, we will look at other features you will often meet in TypeScript code.

## Topics Covered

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

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 09
```

If you get stuck, compare your code with [solutions.ts](solutions.ts).
