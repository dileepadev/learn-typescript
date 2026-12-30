# Lesson 5: File Handling

## Introduction

In this lesson, we will read and write text and binary files with Node.js. The examples work in a temporary folder and remove it when they finish. They use `async` and `await`, which [Lesson 9](../09-more-concepts/README.md) explains in depth. For now, read `await` as "wait for this to finish".

## Topics Covered

Open the files in this order.

### [text-files.ts](text-files.ts)

1. **Reading and Writing**: `readFile`, `writeFile`, and `appendFile`.
2. **Line by Line**: Reading large files in small pieces.
3. **JSON Files**: Saving and loading objects.
4. **File Information**: Size, renaming, listing, and missing files.

### [binary-files.ts](binary-files.ts)

1. **Buffers**: Working with raw bytes.
2. **Fixed Layouts**: Storing numbers in a binary format.
3. **Partial Reads**: Reading only the bytes you need.
4. **Streams**: Copying files piece by piece.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 05

# Or run one file
npx ts-node 05-file-handling/text-files.ts
```

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Forgetting `await`.** Without it you get a `Promise`, not the content of the file.
- **Checking that a file exists before reading it.** It can disappear in between. Read it, and handle the `ENOENT` error.
- **Joining paths with `+`.** `path.join` handles the separators for you on every operating system.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

What does this print?

```ts
import { appendFileSync, readFileSync, rmSync, writeFileSync } from "node:fs";

writeFileSync("quiz.txt", "one ");
writeFileSync("quiz.txt", "two ");
appendFileSync("quiz.txt", "three");

console.log(readFileSync("quiz.txt", "utf8"));
rmSync("quiz.txt");
```

<details>
<summary>Answer</summary>

```text
two three
```

`writeFileSync` replaces what is in the file. `appendFileSync` adds to the end.

</details>

### Question 2

What does this print?

```ts
console.log("€".length, Buffer.byteLength("€"));
```

<details>
<summary>Answer</summary>

```text
1 3
```

It is one character, but UTF-8 needs three bytes to store it.

</details>

### Question 3

A log file is 10 GB. Why is `readFile` a bad way to count its lines?

<details>
<summary>Answer</summary>

`readFile` tries to load the whole file into memory. Reading it line by line needs only a small part at a time.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 05
```

<details>
<summary>Hints</summary>

- `countLines`: Read the file, split it on `"\n"`, and use `trim()` to find the blank lines.
- `appendNumber`: Read inside `try`. In `catch`, continue only when the error code is `"ENOENT"`, and rethrow anything else.
- `isPng`: Compare the first eight bytes with `Buffer.from([...])`, using `equals`. Reading the whole file works, but `open` lets you read only eight bytes.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[← Lesson 4: Type System](../04-type-system/README.md) | [All lessons](../README.md) | [Lesson 6: Error Handling →](../06-error-handling/README.md)
