# Lesson 5: File Handling

## Introduction

In this lesson, we will read and write text and binary files with Node.js. The examples work in a temporary folder and remove it when they finish.

## Topics Covered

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

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 05
```

If you get stuck, compare your code with [solutions.ts](solutions.ts).
