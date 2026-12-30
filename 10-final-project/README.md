# Final Project: Expense Tracker

## Introduction

In this project, we will use everything from the nine lessons to build a small program that works: an expense tracker for the command line. It saves your expenses in a file and shows where your money goes.

## See It Working

The finished version is in [solutions.ts](solutions.ts). Try it from the root of the repository before you build your own:

```bash
npx ts-node 10-final-project/cli.ts add 4.50 food Lunch with Ravi
npx ts-node 10-final-project/cli.ts add 3 transport Bus
npx ts-node 10-final-project/cli.ts add 8 food
npx ts-node 10-final-project/cli.ts report
```

The last command prints:

```text
food            $12.50
transport        $3.00
Total           $15.50
```

Your expenses are saved in `expenses.json` in the root of the repository. Git ignores this file. Delete it to start again.

## Commands

| Command | Output |
| --- | --- |
| `add 4.50 food Lunch` | `Added #1: $4.50 for food` |
| `list` | One line for each expense, such as `#1 $4.50 food Lunch` |
| `report` | The total for each category, highest first, then the total of everything |
| `remove 1` | `Removed #1` |
| Anything else | The `usage` text from [lib/expense.ts](lib/expense.ts) |

- When there are no expenses, `list` and `report` print `No expenses yet.`
- The note is optional and can have more than one word. Without a note, a line in the list ends after the category.
- A new expense gets the highest id in the list plus one. The first id is 1.
- A wrong amount, an unknown category, and an id that does not exist each throw an `InputError`.

## The Files

- [lib/expense.ts](lib/expense.ts): the types, the categories, and the `InputError` class. They are ready to use.
- [exercises.ts](exercises.ts): the functions you will write.
- [cli.ts](cli.ts): the program that calls your functions. It is ready to use.

## Build It

Work through [exercises.ts](exercises.ts) from top to bottom, and check your progress after each step:

```bash
npm run practice -- 10
```

| Step | Function | What You Will Use |
| --- | --- | --- |
| 1 | `parseAmount` | Strings and numbers ([Lesson 1](../01-basic-concepts/README.md)), errors ([Lesson 6](../06-error-handling/README.md)) |
| 2 | `formatMoney` | Numbers and text ([Lesson 1](../01-basic-concepts/README.md)) |
| 3 | `isCategory` | Type guards ([Lesson 4](../04-type-system/README.md)), types from arrays ([Lesson 9](../09-more-concepts/README.md)) |
| 4 | `totalsByCategory` | Maps ([Lesson 2](../02-data-structures/README.md)) |
| 5 | `formatReport` | Arrays and tuples ([Lesson 2](../02-data-structures/README.md)), sorting ([Lesson 8](../08-algorithms/README.md)) |
| 6 | `loadExpenses` | Files ([Lesson 5](../05-file-handling/README.md)), checking data with zod ([Lesson 7](../07-modules-and-libraries/README.md)) |
| 7 | `saveExpenses` | JSON files ([Lesson 5](../05-file-handling/README.md)) |
| 8 | `runCommand` | All the functions above |

<details>
<summary>Hints</summary>

- `parseAmount`: the regular expression `/^\d+(\.\d{1,2})?$/` matches amounts such as `4`, `4.5`, and `4.50`. Use `Math.round`, because `4.35 * 100` is not exactly 435.
- `isCategory`: section 5 of [enums.ts](../09-more-concepts/enums.ts) does the same with colors.
- `formatReport`: `[...map]` turns a `Map` into an array of `[key, value]` tuples, which you can sort.
- `loadExpenses`: `z.enum(categories)` accepts only the known categories. Return `[]` when the error code is `"ENOENT"`, and rethrow anything else.
- `runCommand`: start with `const [command, ...rest] = args` and a `switch`. Give each command a function of its own.

</details>

## Run Your Own Version

When every step is done, open [cli.ts](cli.ts), change `"./solutions"` to `"./exercises"`, and use the program you built.

## Go Further

These have no tests and no solutions. Design them yourself.

1. Save the date of each expense, and add a `report 2026-12` command for one month.
2. Add a budget for each category, and show a warning when you go over it.
3. Add an `export` command that writes a CSV file you can open in a spreadsheet.
4. Write a test for each new command. [exercises.test.ts](exercises.test.ts) shows how.

---

[← Lesson 9: More Concepts](../09-more-concepts/README.md) | [All lessons](../README.md)
