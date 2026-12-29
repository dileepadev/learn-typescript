# Lesson 3: Object-Oriented Programming

## Introduction

In this lesson, we will model things with classes and interfaces, and share behavior between them.

## Topics Covered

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

## Exercises

Write your answers in [exercises.ts](exercises.ts), then check them:

```bash
npm run practice -- 03
```

If you get stuck, compare your code with [solutions.ts](solutions.ts).
