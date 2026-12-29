# Lesson 4: Type System

## Introduction

In this lesson, we will use the parts of the type system that make TypeScript more than JavaScript with annotations.

## Topics Covered

### [unions-and-narrowing.ts](unions-and-narrowing.ts)

1. **Union and Literal Types**: Values that can be one of several types.
2. **Narrowing**: `typeof`, `in`, `instanceof`, and type guards.
3. **Discriminated Unions**: Modeling states safely, with a `never` check.
4. **`unknown` and Intersections**: Safe dynamic values, and combined types.

### [generics.ts](generics.ts)

1. **Generic Functions, Interfaces, and Classes**: Code that works with many types.
2. **Constraints**: Limiting types with `extends`.
3. **`keyof`**: Working with property names safely.

### [utility-types.ts](utility-types.ts)

1. **Object Utilities**: `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, and `Record`.
2. **Union Utilities**: `Exclude`, `Extract`, and `NonNullable`.
3. **Function Utilities**: `ReturnType`, `Parameters`, and `Awaited`.
4. **Mapped Types and `satisfies`**: Writing your own utility types and checking values.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 04

# Or run one file
npx ts-node 04-type-system/unions-and-narrowing.ts
```

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 04
```

If you get stuck, compare your code with [solutions.ts](solutions.ts).
