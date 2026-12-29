// 06-error-handling/exercises.ts
//
// Replace each "throw" with your own code, then run: npm run practice -- 06

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

// 1. Parse the JSON text, or return the fallback when the text is not valid.
export function parseJsonOr(text: string, fallback: unknown): unknown {
    throw new Error("Not implemented yet");
}

// 2. Run the action. Return its value, or the message of the error it threw.
//    When the thrown value is not an Error, use String(value) as the message.
export function attempt<T>(action: () => T): Result<T> {
    throw new Error("Not implemented yet");
}

// 3. Run the async action until it works, at most 'attempts' times.
//    If every attempt fails, throw the last error.
export async function retry<T>(action: () => Promise<T>, attempts: number): Promise<T> {
    throw new Error("Not implemented yet");
}
