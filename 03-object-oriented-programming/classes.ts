// 03-object-oriented-programming/classes.ts

// 1. Fields, a constructor and methods
class Rectangle {
    width: number;
    height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    area(): number {
        return this.width * this.height;
    }
}

const rectangle = new Rectangle(4, 5);
console.log("area:", rectangle.area());

// 2. Access modifiers
// public    - available everywhere (the default)
// protected - available in the class and its subclasses
// private   - available only in the class
// readonly  - can be set only when the object is created
class BankAccount {
    readonly owner: string;
    private balance: number = 0;

    constructor(owner: string) {
        this.owner = owner;
    }

    deposit(amount: number): void {
        if (amount <= 0) throw new Error("The amount must be positive.");
        this.balance += amount;
    }

    getBalance(): number {
        return this.balance;
    }
}

const account = new BankAccount("Sara");
account.deposit(150);
console.log(`${account.owner} has ${account.getBalance()}`);
// account.balance = 1000000; // Error: Property 'balance' is private.
// account.owner = "Ravi"; // Error: 'owner' is a read-only property.

// 3. Parameter properties
// A modifier in the constructor declares the field and assigns it.
class Product {
    constructor(
        public readonly name: string,
        private price: number,
    ) {}

    describe(): string {
        return `${this.name} costs ${this.price}`;
    }
}

console.log(new Product("Notebook", 3.5).describe());

// 4. Private fields with #
// TypeScript's 'private' is only checked by the compiler. A # field is part of
// JavaScript and stays private while the program runs.
class Secret {
    #code: string;

    constructor(code: string) {
        this.#code = code;
    }

    matches(guess: string): boolean {
        return guess === this.#code;
    }
}

const secret = new Secret("1234");
console.log("matches:", secret.matches("0000"), secret.matches("1234"));

// 5. Getters and setters look like fields but run code
class Temperature {
    constructor(private celsius: number) {}

    get fahrenheit(): number {
        return (this.celsius * 9) / 5 + 32;
    }

    set fahrenheit(value: number) {
        this.celsius = ((value - 32) * 5) / 9;
    }

    get inCelsius(): number {
        return this.celsius;
    }
}

const water = new Temperature(100);
console.log("fahrenheit:", water.fahrenheit);
water.fahrenheit = 32;
console.log("celsius:", water.inCelsius);

// 6. Static members belong to the class, not to each object
class IdGenerator {
    private static last = 0;

    static next(): number {
        return ++IdGenerator.last;
    }
}

console.log("ids:", IdGenerator.next(), IdGenerator.next());
