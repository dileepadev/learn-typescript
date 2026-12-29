// 01-basic-concepts/functions.ts

// 1. Function declarations
function add(a: number, b: number): number {
    return a + b;
}

console.log("add:", add(2, 3));
// add("2", 3); // Error: Argument of type 'string' is not assignable to parameter of type 'number'.

// 2. Arrow functions
const multiply = (a: number, b: number): number => a * b;
console.log("multiply:", multiply(4, 5));

// 3. Optional parameters
// An optional parameter has the type 'string | undefined' inside the function.
function fullName(first: string, last?: string): string {
    return last ? `${first} ${last}` : first;
}

console.log("fullName:", fullName("Ada"), "/", fullName("Ada", "Lovelace"));

// 4. Default parameters
function power(base: number, exponent: number = 2): number {
    return base ** exponent;
}

console.log("power:", power(5), power(2, 10));

// 5. Rest parameters collect any number of arguments into an array
function sum(...values: number[]): number {
    return values.reduce((total, value) => total + value, 0);
}

console.log("sum:", sum(1, 2, 3, 4));

// 6. Function types and callbacks
type Operation = (a: number, b: number) => number;

function calculate(a: number, b: number, operation: Operation): number {
    return operation(a, b);
}

console.log("calculate:", calculate(10, 4, (a, b) => a - b));

// 7. Closures
// The returned function remembers the 'count' variable.
function createCounter(): () => number {
    let count = 0;
    return () => ++count;
}

const nextId = createCounter();
console.log("counter:", nextId(), nextId(), nextId());

// 8. Overloads describe a function that accepts different argument types
function double(value: number): number;
function double(value: string): string;
function double(value: number | string): number | string {
    return typeof value === "number" ? value * 2 : value + value;
}

console.log("double:", double(21), double("ha"));
