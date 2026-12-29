// 03-object-oriented-programming/solutions.ts

import type { Account, Counter, Shape } from "./exercises";

class SimpleCounter implements Counter {
    private count = 0;

    get value(): number {
        return this.count;
    }

    increment(): void {
        this.count++;
    }

    reset(): void {
        this.count = 0;
    }
}

export function createCounter(): Counter {
    return new SimpleCounter();
}

abstract class BaseShape implements Shape {
    protected abstract readonly name: string;
    abstract area(): number;

    describe(): string {
        return `${this.name}: ${this.area().toFixed(1)}`;
    }
}

class Rectangle extends BaseShape {
    protected readonly name = "rectangle";

    constructor(
        private width: number,
        private height: number,
    ) {
        super();
    }

    area(): number {
        return this.width * this.height;
    }
}

class Circle extends BaseShape {
    protected readonly name = "circle";

    constructor(private radius: number) {
        super();
    }

    area(): number {
        return Math.PI * this.radius ** 2;
    }
}

export function createRectangle(width: number, height: number): Shape {
    return new Rectangle(width, height);
}

export function createCircle(radius: number): Shape {
    return new Circle(radius);
}

class BasicAccount implements Account {
    private total = 0;

    get balance(): number {
        return this.total;
    }

    deposit(amount: number): void {
        this.checkAmount(amount);
        this.total += amount;
    }

    withdraw(amount: number): void {
        this.checkAmount(amount);
        if (amount > this.total) throw new Error("The balance is too low.");
        this.total -= amount;
    }

    private checkAmount(amount: number): void {
        if (amount <= 0) throw new Error("The amount must be positive.");
    }
}

export function createAccount(): Account {
    return new BasicAccount();
}
