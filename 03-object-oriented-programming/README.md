# Lesson 3: Object-Oriented Programming

## Introduction

In this lesson, we will model things with classes and interfaces, and share behavior between them.

## Topics Covered

Open the files in this order.

### [classes.ts](classes.ts)

1. **Class Basics**: Fields, constructors, and methods.
2. **Access Modifiers**: `public`, `protected`, `private`, `readonly`, and `#private` fields.
3. **Getters and Setters**: Fields that run code.
4. **Static Members**: Members that belong to the class itself.

### [interfaces.ts](interfaces.ts)

1. **Interfaces**: Describing the shape of an object.
2. **Extending and Implementing**: Building on interfaces and using them in classes.
3. **Structural Typing**: Why matching members are enough.
4. **Interface or Type Alias**: When to use which.

### [inheritance-and-polymorphism.ts](inheritance-and-polymorphism.ts)

1. **Inheritance**: `extends`, `super`, and `override`.
2. **Polymorphism**: One call, different behavior.
3. **Abstract Classes**: Base classes with parts left to fill in.
4. **Composition**: An alternative to inheritance.

## How to Run

Run these commands from the root of the repository, after `npm install`.

```bash
# Run every example in this lesson
npm start -- 03

# Or run one file
npx ts-node 03-object-oriented-programming/classes.ts
```

Then change something in the file and run it again. Lines marked `// Error` show code that TypeScript rejects: uncomment one to see the message.

## Common Mistakes

- **Trusting `private` to hide a secret.** Only the compiler checks it. Use a `#private` field when the value must stay hidden while the program runs.
- **Building tall family trees.** Deep inheritance is hard to change. Prefer small classes that use each other.
- **Passing a method as a callback.** `setTimeout(counter.increment)` loses `this`. Write `setTimeout(() => counter.increment())`.

## Check Your Understanding

Decide on your answer before you open it.

### Question 1

What does this print?

```ts
class Parent {
    name(): string {
        return "parent";
    }

    introduce(): string {
        return `I am the ${this.name()}`;
    }
}

class Child extends Parent {
    override name(): string {
        return "child";
    }
}

console.log(new Child().introduce());
```

<details>
<summary>Answer</summary>

```text
I am the child
```

`introduce` comes from `Parent`, but `this` is a `Child`, so the overridden `name` is used. This is polymorphism.

</details>

### Question 2

Does this compile?

```ts
interface Named {
    name: string;
}

class Robot {
    name = "R2";
    battery = 80;
}

const thing: Named = new Robot();
console.log(thing.name);
```

<details>
<summary>Answer</summary>

Yes. `Robot` has a `name`, and that is all `Named` asks for. The class does not need to say `implements Named`.

</details>

### Question 3

Does this compile?

```ts
interface Named {
    name: string;
}

const thing: Named = { name: "R2", battery: 80 };
```

<details>
<summary>Answer</summary>

No. TypeScript is stricter with an object that you write directly in place: an extra property there is often a typo.

</details>

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 03
```

<details>
<summary>Hints</summary>

- `createCounter`: `get value(): number` satisfies `readonly value` in the interface.
- `createRectangle` and `createCircle`: Write `describe()` once, in the abstract class. `toFixed(1)` gives one decimal.
- `createAccount`: Both methods need the same check, so give it a private method of its own.

</details>

When you are done, compare your code with [solutions.ts](solutions.ts). There is often more than one good answer.

---

[← Lesson 2: Data Structures](../02-data-structures/README.md) | [All lessons](../README.md) | [Lesson 4: Type System →](../04-type-system/README.md)
