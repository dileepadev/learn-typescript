# Lesson 7: Modules and Libraries

## Introduction

In this lesson, we will split code into modules and use a package from npm.

## Topics Covered

### [using-modules.ts](using-modules.ts)

1. **Exports and Imports**: Named, default, renamed, and namespace imports. The imported modules are [geometry.ts](geometry.ts) and [logger.ts](logger.ts).
2. **Type-Only Imports**: Imports that disappear when the code is compiled.
3. **Built-in Modules**: Using what Node.js includes.
4. **Dynamic Imports**: Loading a module only when it is needed.

### [external-packages.ts](external-packages.ts)

1. **npm Packages**: Installing packages and their types.
2. **[zod](https://zod.dev)**: Checking data while the program runs, and creating types from schemas.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 07

# Or run one file
npx ts-node 07-modules-and-libraries/using-modules.ts
```

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 07
```

If you get stuck, compare your code with [solutions.ts](solutions.ts).
