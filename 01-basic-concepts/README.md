# Lesson 1: Basic Concepts

## Introduction

In this lesson, we will cover the fundamental building blocks of TypeScript: variables, type annotations, control flow, and functions.

## Topics Covered

### [variables.ts](variables.ts)

1. **Basic Types**: `boolean`, `number`, `string`.
2. **Type Annotations**: Explicitly specifying types (e.g., `let count: number`).
3. **Type Inference**: Allowing TypeScript to deduce the type automatically.
4. **The `any` Type**: Working with dynamic content (use sparingly!).
5. **Arrays**: Typed lists of data.
6. **Functions**: Typing arguments and return values.

### [control-flow.ts](control-flow.ts)

1. **Conditions**: `if`, `else`, `switch`, and the ternary operator.
2. **Loops**: `for`, `for...of`, `for...in`, `while`, and `do...while`.
3. **Loop Control**: `break` and `continue`.

### [functions.ts](functions.ts)

1. **Function Styles**: Declarations and arrow functions.
2. **Parameters**: Optional, default, and rest parameters.
3. **Functions as Values**: Function types, callbacks, and closures.
4. **Overloads**: One function that accepts different argument types.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 01

# Or run one file
npx ts-node 01-basic-concepts/variables.ts
```

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 01
```

If you get stuck, compare your code with [solutions.ts](solutions.ts).
