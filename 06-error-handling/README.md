# Lesson 6: Error Handling

## Introduction

In this lesson, we will deal with things that go wrong, without hiding problems.

## Topics Covered

### [try-catch-finally.ts](try-catch-finally.ts)

1. **`try`, `catch`, and `finally`**: Handling errors and cleaning up.
2. **The `unknown` Error**: Checking what was caught before using it.
3. **Built-in Errors and Rethrowing**: Handling only what you expect.
4. **Async Errors**: Using `try` and `catch` with `await`.

### [custom-errors.ts](custom-errors.ts)

1. **Custom Errors**: Error classes with extra information.
2. **`cause`**: Keeping the original error.
3. **Result Types**: Returning errors instead of throwing them.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 06

# Or run one file
npx ts-node 06-error-handling/try-catch-finally.ts
```

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 06
```

If you get stuck, compare your code with [solutions.ts](solutions.ts).
