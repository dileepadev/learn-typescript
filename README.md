# Learn TypeScript

This repository contains code examples and exercises for learning TypeScript.

## Lessons

Each lesson has short, runnable examples, a set of exercises, and solutions. Start at the top if you are new to TypeScript.

| # | Lesson | What's Included |
| --- | --- | --- |
| 01 | [Basic Concepts](01-basic-concepts) | Variables, loops, and functions with type annotations |
| 02 | [Data Structures](02-data-structures) | Arrays, Maps, Sets, and Tuples |
| 03 | [Object-Oriented Programming](03-object-oriented-programming) | Classes, interfaces, inheritance, and polymorphism |
| 04 | [Type System](04-type-system) | Unions, generics, and utility types |
| 05 | [File Handling](05-file-handling) | Reading and writing text and binary files with Node.js |
| 06 | [Error Handling](06-error-handling) | `try`, `catch`, `finally`, custom errors, and result types |
| 07 | [Modules and Libraries](07-modules-and-libraries) | Importing and exporting code, and using external packages |
| 08 | [Algorithms](08-algorithms) | Common sorting and searching algorithms |
| 09 | [More Concepts](09-more-concepts) | Enums, async code, and generators |

## Getting Started

You need [Node.js](https://nodejs.org/) 22 or later.

```bash
git clone https://github.com/dileepadev/learn-typescript.git
cd learn-typescript
npm install
```

## Running the Examples

```bash
# Run every example
npm start

# Run the examples of one lesson
npm start -- 02

# Run one file
npx ts-node 02-data-structures/arrays.ts
```

## Doing the Exercises

1. Open `exercises.ts` in a lesson folder and replace each `throw` with your own code.
2. Check your answers. Exercises you have not done yet are reported as failed.

   ```bash
   # Check one lesson
   npm run practice -- 02

   # Check every lesson
   npm run practice
   ```

3. Compare your code with `solutions.ts` in the same folder.

## Scripts

| Command | What It Does |
| --- | --- |
| `npm run build` | Type-checks the code and compiles it to `dist` |
| `npm start` | Runs the examples |
| `npm run practice` | Checks your answers in `exercises.ts` |
| `npm test` | Checks the provided solutions |

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## License

This project is available under the [MIT License](LICENSE).
