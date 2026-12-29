// 03-object-oriented-programming/exercises.ts
//
// Write a class for each interface and return an instance of it from the
// function, then run: npm run practice -- 03

export interface Counter {
    readonly value: number;
    increment(): void;
    reset(): void;
}

export interface Shape {
    area(): number;
    describe(): string;
}

export interface Account {
    readonly balance: number;
    deposit(amount: number): void;
    withdraw(amount: number): void;
}

// 1. A counter that starts at 0. Use a private field and a getter for 'value'.
export function createCounter(): Counter {
    throw new Error("Not implemented yet");
}

// 2. Two shapes that share an abstract base class. describe() returns the name
//    and the area with one decimal, e.g. "rectangle: 12.0" and "circle: 3.1".
export function createRectangle(width: number, height: number): Shape {
    throw new Error("Not implemented yet");
}

export function createCircle(radius: number): Shape {
    throw new Error("Not implemented yet");
}

// 3. An account that starts at 0. Throw an Error when an amount is not positive
//    or when a withdrawal is larger than the balance.
export function createAccount(): Account {
    throw new Error("Not implemented yet");
}
