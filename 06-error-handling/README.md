# Lesson 6: Error Handling

## Introduction

In this lesson, we will deal with things that go wrong, without hiding problems.

## Topics Covered

Open the files in this order.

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

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Leaving `catch` empty.** The problem is still there, but now nobody can see it.
- **Catching everything.** Handle the errors you expect, and rethrow the rest.
- **Throwing text.** `throw "failed"` has no stack trace. Throw an `Error`.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

What does this print?

```ts
function load(): string {
    try {
        return "result";
    } finally {
        console.log("cleanup");
    }
}

console.log(load());
```

<details>
<summary>Answer</summary>

```text
cleanup
result
```

`finally` runs before the function hands back its value, even after a `return`.

</details>

### Question 2

Does this compile?

```ts
try {
    JSON.parse("{");
} catch (error) {
    console.log(error.message);
}
```

<details>
<summary>Answer</summary>

No. `error` is `unknown`, because any value can be thrown. Check `error instanceof Error` first.

</details>

### Question 3

What does this print?

```ts
async function fail(): Promise<string> {
    throw new Error("broken");
}

async function load(): Promise<string> {
    try {
        return fail();
    } catch {
        return "fallback";
    }
}

load()
    .then((value) => console.log(value))
    .catch((error: Error) => console.log("not handled:", error.message));
```

<details>
<summary>Answer</summary>

```text
not handled: broken
```

Without `await`, the function leaves the `try` block before the promise fails. `return await fail()` would give `fallback`.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 06
```

<details>
<summary>Hints</summary>

- `parseJsonOr`: `return` works inside both `try` and `catch`.
- `attempt`: Section 6 of [try-catch-finally.ts](try-catch-finally.ts) turns any thrown value into a message.
- `retry`: Loop with `for`, and use `return await action()` inside `try`. Remember the error in a variable that lives outside the loop.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[← Lesson 5: File Handling](../05-file-handling/README.md) | [All lessons](../README.md) | [Lesson 7: Modules and Libraries →](../07-modules-and-libraries/README.md)
