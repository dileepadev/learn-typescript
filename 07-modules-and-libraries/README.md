# Lesson 7: Modules and Libraries

## Introduction

In this lesson, we will split code into modules and use a package from npm.

## Topics Covered

Open the files in this order.

### [using-modules.ts](using-modules.ts)

1. **Exports and Imports**: Named, default, renamed, and namespace imports. The imported modules are [lib/geometry.ts](lib/geometry.ts) and [lib/logger.ts](lib/logger.ts).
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

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Trusting outside data because it has a type.** Types are gone when the program runs. Check files, user input, and network responses.
- **Importing in circles.** If `a.ts` imports `b.ts` and `b.ts` imports `a.ts`, one of them may see an unfinished module. Move the shared part to a third file.
- **Installing a package for one line of code.** Every package is something to update and to trust.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

What does this print?

```ts
interface Product {
    price: number;
}

const product = JSON.parse('{"price": "free"}') as Product;
console.log(typeof product.price);
```

<details>
<summary>Answer</summary>

```text
string
```

The type says `number`, but nothing checked the data. A zod schema would have reported the problem.

</details>

### Question 2

Does this compile?

```ts
import { square } from "./lib/geometry";

console.log(square(3));
```

<details>
<summary>Answer</summary>

No. `square` exists in that file, but it is not exported.

</details>

### Question 3

Three files import the same module. How many times does the code in that module run?

<details>
<summary>Answer</summary>

Once. Node.js keeps the module after the first import, and every file gets the same one.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 07
```

<details>
<summary>Hints</summary>

- `pathLength`: Add up the distance between each point and the one before it, so start the loop at 1.
- `baseName`: `path.parse` splits a path into its parts. Look at what it returns.
- `parseProduct`: `z.number().positive()` checks the price. `parse` throws for you when something is wrong.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[← Lesson 6: Error Handling](../06-error-handling/README.md) | [All lessons](../README.md) | [Lesson 8: Algorithms →](../08-algorithms/README.md)
