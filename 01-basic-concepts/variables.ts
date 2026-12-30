// 01-basic-concepts/variables.ts

// 1. Basic Types
// A type annotation, such as ': boolean', says which values a variable can hold.

let isPending: boolean = false;
let total: number = 100;
let username: string = "Dileepa";

console.log(`User: ${username}, Total: ${total}, Pending: ${isPending}`);

// 2. let and const
// A 'let' variable can get a new value. A 'const' variable cannot.
// Use const unless you need to change the value.
let attempts: number = 1;
attempts = 2;
const maxAttempts: number = 3;
// maxAttempts = 4; // Error: Cannot assign to 'maxAttempts' because it is a constant.
console.log(`Attempt ${attempts} of ${maxAttempts}`);

// 3. Type Inference
// TypeScript can often infer the type if you initialize the variable.
let courseName = "Learn TypeScript"; // inferred as string
// courseName = 10; // Error: Type 'number' is not assignable to type 'string'.
console.log(`Course: ${courseName}`);

// 4. The 'any' Type
// Ideally, avoid 'any' as it opts out of type checking.
let notSure: any = 4;
notSure = "maybe a string instead";
notSure = false; // okay, definitely a boolean
console.log(`Current value of notSure: ${notSure}`);

// 5. Arrays
// You can define arrays in two ways:
let scores: number[] = [85, 90, 78];
let fruits: Array<string> = ["Apple", "Orange", "Banana"];

console.log("Scores:", scores);
console.log("Fruits:", fruits);

// 6. Functions and Types
function greet(name: string): string {
    return `Hello, ${name}!`;
}

// Void return type for functions that don't return a value
function logMessage(message: string): void {
    console.log("LOG:", message);
}

const greeting = greet(username);
logMessage(greeting);
