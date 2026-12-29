// 09-more-concepts/exercises.ts
//
// Replace each "throw" with your own code, then run: npm run practice -- 09

// 1. Return the next traffic light: green -> yellow -> red -> green.
export type Light = "green" | "yellow" | "red";

export function nextLight(light: Light): Light {
    throw new Error("Not implemented yet");
}

// 2. Run the async function on every item at the same time, and return the
//    results in the same order as the items.
export async function mapAsync<T, R>(items: T[], action: (item: T) => Promise<R>): Promise<R[]> {
    throw new Error("Not implemented yet");
}

// 3. A generator that yields start, start + step, ... and stops before end.
//    The step is always positive.
export function* range(start: number, end: number, step: number = 1): Generator<number> {
    throw new Error("Not implemented yet");
}
