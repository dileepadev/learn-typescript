# Lesson 2: Data Structures

## Introduction

In this lesson, we will store and organize data with arrays, maps, sets, and tuples.

## Topics Covered

Open the files in this order.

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

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Sorting numbers without a compare function.** `sort()` compares items as text, so 10 comes before 9.
- **Reading past the end of an array.** `numbers[99]` has the type `number`, but its value is `undefined`. Check the length, or use `at()`, whose type includes `undefined`.
- **Searching a long array again and again.** `includes()` checks every item. A `Set` finds a value directly.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

What does this print?

```ts
const numbers = [3, 1, 2];
const sorted = numbers.sort((a, b) => a - b);

console.log(numbers.join(" "));
console.log(sorted === numbers);
```

<details>
<summary>Answer</summary>

```text
1 2 3
true
```

`sort()` changes the original array and returns it. Use `toSorted()` to keep the original.

</details>

### Question 2

Does this compile?

```ts
const scores = new Map([["Sara", 90]]);
const doubled = scores.get("Sara") * 2;
```

<details>
<summary>Answer</summary>

No. `get()` may return `undefined`, because the key may be missing. Handle that first, for example with `(scores.get("Sara") ?? 0) * 2`.

</details>

### Question 3

Array, Map, Set, or tuple? Pick one for each: the visitors of a website without repeats, the price of each product, and a point with `x` and `y`.

<details>
<summary>Answer</summary>

A `Set` for the visitors, a `Map` from product to price, and a tuple such as `[x: number, y: number]` for the point. An object `{ x, y }` is just as good for the point.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 02
```

<details>
<summary>Hints</summary>

- `average`: Handle the empty array first, because dividing by 0 gives `NaN`. Then use `reduce`.
- `countWords`: Section 4 of [maps-and-sets.ts](maps-and-sets.ts) counts in the same way. Splitting on a space leaves empty strings when there are two spaces in a row.
- `intersection`: Put the second array in a `Set`, then use `filter`. A second `Set` removes the duplicates.
- `swap`: Destructure the pair, then return the values the other way round.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[← Lesson 1: Basic Concepts](../01-basic-concepts/README.md) | [All lessons](../README.md) | [Lesson 3: Object-Oriented Programming →](../03-object-oriented-programming/README.md)
