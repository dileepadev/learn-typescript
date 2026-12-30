# Lesson 1: Basic Concepts

## Introduction

In this lesson, we will cover the fundamental building blocks of TypeScript: variables, type annotations, text and numbers, control flow, functions, and objects.

## Topics Covered

Open the files in this order.

### [variables.ts](variables.ts)

1. **Basic Types**: `boolean`, `number`, `string`.
2. **Type Annotations**: Explicitly specifying types (e.g., `let count: number`).
3. **`let` and `const`**: Values that can change, and values that cannot.
4. **Type Inference**: Allowing TypeScript to deduce the type automatically.
5. **The `any` Type**: Working with dynamic content (use sparingly!).
6. **Arrays**: Typed lists of data.
7. **Functions**: Typing arguments and return values.

### [strings-and-numbers.ts](strings-and-numbers.ts)

1. **Text**: Template literals and common string methods.
2. **Numbers**: Arithmetic, rounding, and converting to and from text.
3. **Surprises**: `NaN`, inexact decimals, and `===`.

### [control-flow.ts](control-flow.ts)

1. **Conditions**: `if`, `else`, `switch`, and the ternary operator.
2. **Loops**: `for`, `for...of`, `for...in`, `while`, and `do...while`.
3. **Loop Control**: `break` and `continue`.

### [functions.ts](functions.ts)

1. **Function Styles**: Declarations and arrow functions.
2. **Parameters**: Optional, default, and rest parameters.
3. **Functions as Values**: Function types, callbacks, and closures.
4. **Overloads**: One function that accepts different argument types.

### [objects.ts](objects.ts)

1. **Object Types**: Type aliases, optional and readonly properties.
2. **Missing Values**: `?.` and `??`.
3. **Destructuring and Spread**: Unpacking and copying objects.
4. **References**: Why two variables can share one object.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 01

# Or run one file
npx ts-node 01-basic-concepts/variables.ts
```

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Using `any` to silence an error.** It switches off checking for everything the value touches. When you do not know a type, use `unknown`, which Lesson 4 explains.
- **Comparing with `==`.** It converts types before it compares. Use `===`.
- **Annotating everything.** `const city = "Galle"` is already a string. Annotate function parameters, and let TypeScript infer most of the rest.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

What does this print?

```ts
const volume = 0;

console.log(volume || 50);
console.log(volume ?? 50);
```

<details>
<summary>Answer</summary>

```text
50
0
```

`||` replaces every falsy value, including `0`. `??` replaces only `null` and `undefined`.

</details>

### Question 2

Does this compile?

```ts
const user = { name: "Nimal" };

user.name = "Sara";
user = { name: "Ravi" };
```

<details>
<summary>Answer</summary>

No. The last line fails. `const` stops the variable from getting a new value, but it does not freeze the object inside it.

</details>

### Question 3

What does this print?

```ts
const original = { score: 1 };
const copy = original;

copy.score = 2;
console.log(original.score);
```

<details>
<summary>Answer</summary>

```text
2
```

Both variables refer to the same object. `{ ...original }` would make a real copy.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 01
```

<details>
<summary>Hints</summary>

- `celsiusToFahrenheit`: The formula is in the comment. It needs one `return`.
- `fizzBuzz`: `value % 3 === 0` means that 3 divides the value. Think about which check has to come first.
- `countVowels`: Turn the text into lower case, loop over it with `for...of`, and use `"aeiou".includes(...)`.
- `createMultiplier`: Return an arrow function. It remembers `factor`, like the counter in [functions.ts](functions.ts).
- `introduce`: You need both `?.` and `??`.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[All lessons](../README.md) | [Lesson 2: Data Structures →](../02-data-structures/README.md)
