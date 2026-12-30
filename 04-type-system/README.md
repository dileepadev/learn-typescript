# Lesson 4: Type System

## Introduction

In this lesson, we will use the parts of the type system that make TypeScript more than JavaScript with annotations.

## Topics Covered

Open the files in this order.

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
4. **`satisfies`**: Checking a value without losing its exact type.

### [advanced-types.ts](advanced-types.ts)

1. **Mapped Types**: Building a type from the properties of another.
2. **Template Literal Types**: Building text types.
3. **Conditional Types and `infer`**: Types that depend on other types.
4. **Recursive Types**: Describing nested data.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 04

# Or run one file
npx ts-node 04-type-system/unions-and-narrowing.ts
```

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Using `as` to make an error go away.** `value as User` checks nothing. It only tells the compiler to believe you. Narrow the value instead.
- **Making everything generic.** If a type parameter appears only once, a plain type is usually enough.
- **Forgetting that `typeof null` is `"object"`.** Check for `null` separately.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

Does this compile?

```ts
function size(value: string | string[]): number {
    return value.length;
}

console.log(size("four"));
```

<details>
<summary>Answer</summary>

Yes. Both members of the union have a `length`, so no narrowing is needed.

</details>

### Question 2

Does this compile?

```ts
function shout(value: string | number): string {
    return value.toUpperCase();
}
```

<details>
<summary>Answer</summary>

No. A `number` has no `toUpperCase`. Check `typeof value === "string"` first.

</details>

### Question 3

What does this print?

```ts
const settings: Readonly<{ tags: string[] }> = { tags: ["a"] };

settings.tags.push("b");
console.log(settings.tags.length);
```

<details>
<summary>Answer</summary>

```text
2
```

`Readonly` protects only the first level. You cannot replace `tags`, but you can still change the array inside it. `readonly string[]` would prevent that.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 04
```

<details>
<summary>Hints</summary>

- `area`: Use `switch (shape.kind)`. Inside each case, TypeScript knows which properties exist.
- `groupBy`: Create an empty array the first time you see a key, then push the item.
- `pick`: Start with `const result = {} as Pick<T, K>`. This is one of the few places where `as` is reasonable.
- `hasName`: Check in this order: it is an object, it is not `null`, it has a `name`, and the name is a string.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[← Lesson 3: Object-Oriented Programming](../03-object-oriented-programming/README.md) | [All lessons](../README.md) | [Lesson 5: File Handling →](../05-file-handling/README.md)
