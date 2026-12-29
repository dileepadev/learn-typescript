// 04-type-system/unions-and-narrowing.ts

// 1. A union type allows one of several types
type Id = number | string;

// 2. Narrowing with typeof
// Before the check, only members shared by both types are available.
function formatId(id: Id): string {
    if (typeof id === "string") {
        return id.toUpperCase(); // id is a string here
    }
    return id.toString().padStart(4, "0"); // id is a number here
}

console.log("ids:", formatId("ab1"), formatId(42));

// 3. Literal types allow only exact values
type Direction = "up" | "down" | "left" | "right";

function move(direction: Direction): string {
    return `Moving ${direction}`;
}

console.log(move("up"));
// move("sideways"); // Error: Argument of type '"sideways"' is not assignable to parameter of type 'Direction'.

// 4. null and undefined
// With "strict" on, you have to handle them before using the value.
function initials(name: string | null | undefined): string {
    if (!name) return "?";
    return name
        .split(" ")
        .map((part) => part[0])
        .join("");
}

console.log("initials:", initials("Ada Lovelace"), initials(null));

// 5. Narrowing with 'in' and instanceof
interface Car {
    drive(): string;
}

interface Boat {
    sail(): string;
}

function travel(vehicle: Car | Boat): string {
    return "drive" in vehicle ? vehicle.drive() : vehicle.sail();
}

function toIso(date: Date | string): string {
    return date instanceof Date ? date.toISOString() : new Date(date).toISOString();
}

console.log(travel({ sail: () => "Sailing" }), toIso("2026-01-01"));

// 6. Discriminated unions
// Every member has a field with a different literal type, here 'status'.
type RequestState =
    | { status: "loading" }
    | { status: "success"; data: string[] }
    | { status: "error"; message: string };

function render(state: RequestState): string {
    switch (state.status) {
        case "loading":
            return "Loading...";
        case "success":
            return `Loaded ${state.data.length} items`;
        case "error":
            return `Failed: ${state.message}`;
        default: {
            // If a new status is added and not handled above, this line stops compiling.
            const unhandled: never = state;
            return unhandled;
        }
    }
}

console.log(render({ status: "loading" }));
console.log(render({ status: "success", data: ["a", "b"] }));
console.log(render({ status: "error", message: "timeout" }));

// 7. Type guards
// 'value is string[]' tells the compiler what a true result means.
function isStringArray(value: unknown): value is string[] {
    return Array.isArray(value) && value.every((item) => typeof item === "string");
}

// 'unknown' is the safe version of 'any': check it before you use it.
const input: unknown = JSON.parse('["x", "y"]');

if (isStringArray(input)) {
    console.log("joined:", input.join("-"));
}

// 8. Intersection types combine types
type Timestamped = { createdAt: Date };
type Post = { title: string };
type SavedPost = Post & Timestamped;

const post: SavedPost = { title: "Hello", createdAt: new Date(0) };
console.log("post:", post.title, post.createdAt.getUTCFullYear());
