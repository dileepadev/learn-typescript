// 06-error-handling/solutions.ts

import type { Result } from "./exercises";

export function parseJsonOr(text: string, fallback: unknown): unknown {
    try {
        return JSON.parse(text);
    } catch {
        return fallback;
    }
}

export function attempt<T>(action: () => T): Result<T> {
    try {
        return { ok: true, value: action() };
    } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
}

export async function retry<T>(action: () => Promise<T>, attempts: number): Promise<T> {
    let lastError: unknown = new Error("There must be at least one attempt.");

    for (let i = 0; i < attempts; i++) {
        try {
            // Without 'await', a rejection would skip this catch block.
            return await action();
        } catch (error) {
            lastError = error;
        }
    }

    throw lastError;
}
