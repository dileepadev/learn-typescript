// 09-more-concepts/solutions.ts

import type { Light } from "./exercises";

export function nextLight(light: Light): Light {
    const next: Record<Light, Light> = { green: "yellow", yellow: "red", red: "green" };
    return next[light];
}

export async function mapAsync<T, R>(items: T[], action: (item: T) => Promise<R>): Promise<R[]> {
    return Promise.all(items.map((item) => action(item)));
}

export function* range(start: number, end: number, step: number = 1): Generator<number> {
    for (let value = start; value < end; value += step) {
        yield value;
    }
}
