# Learn TypeScript

This repository contains code examples and exercises for learning TypeScript.

## Lessons

Nine lessons take you from your first variable to generics and algorithms. Then you build a complete program. You do not need to know TypeScript or JavaScript, but it helps if you have written a little code before.

| # | Lesson | What's Included |
| --- | --- | --- |
| 01 | [Basic Concepts](01-basic-concepts) | Variables, text, numbers, loops, functions, and objects |
| 02 | [Data Structures](02-data-structures) | Arrays, Maps, Sets, and Tuples |
| 03 | [Object-Oriented Programming](03-object-oriented-programming) | Classes, interfaces, inheritance, and polymorphism |
| 04 | [Type System](04-type-system) | Unions, generics, utility types, and advanced types |
| 05 | [File Handling](05-file-handling) | Reading and writing text and binary files with Node.js |
| 06 | [Error Handling](06-error-handling) | `try`, `catch`, `finally`, custom errors, and result types |
| 07 | [Modules and Libraries](07-modules-and-libraries) | Importing and exporting code, and using external packages |
| 08 | [Algorithms](08-algorithms) | Common sorting and searching algorithms |
| 09 | [More Concepts](09-more-concepts) | Enums, async code, and generators |
| 10 | [Final Project](10-final-project) | An expense tracker for the command line that uses every lesson |

## Getting Started

You need [Node.js](https://nodejs.org/) 22 or later.

```bash
git clone https://github.com/dileepadev/learn-typescript.git
cd learn-typescript
npm install
```

## How to Use This Course

Start at Lesson 1 if you are new to TypeScript, or jump to any lesson if you are not. Each lesson works the same way:

1. **Read and run** the example files. The comments explain each step.
2. **Change something** and run it again. This is the fastest way to learn.
3. **Answer the questions** in the lesson's README before you open the answers.
4. **Do the exercises**, and use the hints if you get stuck.
5. **Compare** your code with the solutions.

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
2. Check your answers:

   ```bash
   # Check one lesson
   npm run practice -- 02

   # Check every lesson
   npm run practice
   ```

   You will see what is done, what is wrong, and what to do next:

   ```text
   02-data-structures  1/4
     ✔ average
     ✖ countWords
         Expected values to be strictly equal:
         1 !== 2
     ○ intersection (not started)
     ○ swap (not started)

   1 of 4 done.
   Next: countWords in 02-data-structures/exercises.ts
   ```

3. Compare your code with `solutions.ts` in the same folder.

## Scripts

| Command | What It Does |
| --- | --- |
| `npm run build` | Type-checks the code and compiles it to `dist` |
| `npm start` | Runs the examples |
| `npm run practice` | Checks your answers in `exercises.ts` and shows your progress |
| `npm test` | Checks the provided solutions |

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## License

This project is available under the [MIT License](LICENSE).
