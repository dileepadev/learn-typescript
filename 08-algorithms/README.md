# Lesson 8: Algorithms

## Introduction

In this lesson, we will write common sorting and searching algorithms and compare how fast they grow. The comments use Big O notation: `O(n)` means that twice as many items take about twice as many steps, and `O(n²)` means about four times as many.

## Topics Covered

Open the files in this order.

### [sorting.ts](sorting.ts)

1. **Simple Sorts**: Bubble, selection, and insertion sort.
2. **Faster Sorts**: Merge sort and quick sort.
3. **Compare Functions**: Sorting anything in any order.

### [searching.ts](searching.ts)

1. **Linear and Binary Search**: Finding an item in an array.
2. **Big O in Practice**: Counting steps for a million items.
3. **Graph Search**: Depth-first search and shortest paths with breadth-first search.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 08

# Or run one file
npx ts-node 08-algorithms/sorting.ts
```

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Using binary search on unsorted data.** It can miss an item that is there.
- **Setting `low = middle`.** When two items are left, the middle does not move and the loop never ends. Use `middle + 1`.
- **Writing your own sort in real code.** The built-in one is fast and well tested.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

What does this print?

```ts
const people = [
    { name: "Sara", age: 34 },
    { name: "Nimal", age: 28 },
    { name: "Ravi", age: 34 },
];

people.sort((a, b) => a.age - b.age);
console.log(people.map((person) => person.name).join(" "));
```

<details>
<summary>Answer</summary>

```text
Nimal Sara Ravi
```

The built-in sort is stable: Sara and Ravi have the same age, so they keep their original order.

</details>

### Question 2

A sorted array has 1,000 items. How many items does binary search look at, at most?

<details>
<summary>Answer</summary>

10. Each look removes about half of what is left: 1,000, 500, 250, 125, 62, 31, 15, 7, 3, 1.

</details>

### Question 3

An array is already sorted, except for one item near the end. Which is faster, insertion sort or selection sort?

<details>
<summary>Answer</summary>

Insertion sort. It moves that one item and barely touches the others. Selection sort searches all the remaining items every time.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 08
```

<details>
<summary>Hints</summary>

- `sortNumbers`: Pick any algorithm from [sorting.ts](sorting.ts), and try to write it without looking.
- `firstIndexOf`: When the middle item equals the target, do not stop. An equal item may still be to the left.
- `twoSum`: For each number, you know which other number you need. Remember the numbers you have already seen in a `Map`.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[← Lesson 7: Modules and Libraries](../07-modules-and-libraries/README.md) | [All lessons](../README.md) | [Lesson 9: More Concepts →](../09-more-concepts/README.md)
