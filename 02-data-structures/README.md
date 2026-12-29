# Lesson 2: Data Structures

## Introduction

In this lesson, we will store and organize data with arrays, maps, sets, and tuples.

## Topics Covered

### [arrays.ts](arrays.ts)

1. **Array Methods**: Adding, removing, searching, and sorting.
2. **Transformations**: `map`, `filter`, and `reduce`.
3. **Spread and Destructuring**: Copying and unpacking arrays.
4. **Readonly and Nested Arrays**: Arrays that cannot change, and arrays of arrays.

### [maps-and-sets.ts](maps-and-sets.ts)

1. **Map**: Key-value pairs with keys of any type.
2. **Set**: Collections of unique values.
3. **Common Uses**: Counting, removing duplicates, and combining sets.

### [tuples.ts](tuples.ts)

1. **Tuples**: Fixed-length arrays with a type for each position.
2. **Labels, Optional and Rest Elements**: More precise tuple types.
3. **`as const`**: Readonly tuples with exact values.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 02

# Or run one file
npx ts-node 02-data-structures/arrays.ts
```

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 02
```

If you get stuck, compare your code with [solutions.ts](solutions.ts).
