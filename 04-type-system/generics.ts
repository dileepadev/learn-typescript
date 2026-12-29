// 04-type-system/generics.ts

// 1. Generic functions
// T stands for a type that is decided when the function is called.
function firstItem<T>(items: T[]): T | undefined {
    return items[0];
}

const firstNumber = firstItem([10, 20]); // number | undefined
const firstWord = firstItem(["a", "b"]); // string | undefined
console.log("first:", firstNumber, firstWord);

// 2. More than one type parameter
function pair<A, B>(a: A, b: B): [A, B] {
    return [a, b];
}

console.log("pair:", pair("age", 30));

// 3. Constraints
// 'extends' limits which types are allowed.
function longest<T extends { length: number }>(a: T, b: T): T {
    return a.length >= b.length ? a : b;
}

console.log("longest:", longest("apple", "fig"), longest([1], [1, 2]));
// longest(10, 20); // Error: 'number' has no 'length' property.

// 4. keyof
// K can only be the name of a property that T has.
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
    return object[key];
}

const book = { title: "Dune", pages: 412 };
console.log("title:", getProperty(book, "title"), "pages:", getProperty(book, "pages"));
// getProperty(book, "author"); // Error: '"author"' is not assignable to '"title" | "pages"'.

// 5. Generic interfaces, with a default type
interface ApiResponse<T = unknown> {
    status: number;
    body: T;
}

const response: ApiResponse<{ name: string }> = { status: 200, body: { name: "Sara" } };
console.log("response:", response.body.name);

// 6. Generic classes
class Queue<T> {
    private items: T[] = [];

    enqueue(item: T): void {
        this.items.push(item);
    }

    dequeue(): T | undefined {
        return this.items.shift();
    }

    get size(): number {
        return this.items.length;
    }
}

const queue = new Queue<string>();
queue.enqueue("first");
queue.enqueue("second");
console.log("dequeued:", queue.dequeue(), "left:", queue.size);
