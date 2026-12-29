// 04-type-system/solutions.ts

import type { Shape } from "./exercises";

export function area(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "rectangle":
            return shape.width * shape.height;
    }
}

export function groupBy<T>(items: T[], getKey: (item: T) => string): Record<string, T[]> {
    const groups: Record<string, T[]> = {};

    for (const item of items) {
        const key = getKey(item);
        // hasOwn ignores inherited names such as "constructor".
        if (!Object.hasOwn(groups, key)) groups[key] = [];
        groups[key].push(item);
    }

    return groups;
}

export function pick<T extends object, K extends keyof T>(object: T, keys: K[]): Pick<T, K> {
    // The object starts empty, so the compiler needs to be told what it becomes.
    const result = {} as Pick<T, K>;

    for (const key of keys) {
        result[key] = object[key];
    }

    return result;
}

export function hasName(value: unknown): value is { name: string } {
    // typeof null is "object", so null needs its own check.
    return typeof value === "object" && value !== null && "name" in value && typeof value.name === "string";
}
