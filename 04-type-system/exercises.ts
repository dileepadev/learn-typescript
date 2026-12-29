// 04-type-system/exercises.ts
//
// Replace each "throw" with your own code, then run: npm run practice -- 04

export type Shape =
    | { kind: "circle"; radius: number }
    | { kind: "rectangle"; width: number; height: number };

// 1. Return the area of the shape. Narrow the union with 'kind'.
export function area(shape: Shape): number {
    throw new Error("Not implemented yet");
}

// 2. Group the items by the key that getKey returns for each of them.
export function groupBy<T>(items: T[], getKey: (item: T) => string): Record<string, T[]> {
    throw new Error("Not implemented yet");
}

// 3. Return a new object that has only the given keys.
export function pick<T extends object, K extends keyof T>(object: T, keys: K[]): Pick<T, K> {
    throw new Error("Not implemented yet");
}

// 4. A type guard: true when the value is an object with a string 'name'.
export function hasName(value: unknown): value is { name: string } {
    throw new Error("Not implemented yet");
}
