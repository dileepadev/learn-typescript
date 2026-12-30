// 07-modules-and-libraries/lib/geometry.ts
//
// A module with named exports. ../using-modules.ts imports it.

export const PI = 3.14159;

export interface Point {
    x: number;
    y: number;
}

export function distance(a: Point, b: Point): number {
    return Math.hypot(b.x - a.x, b.y - a.y);
}

export function circleArea(radius: number): number {
    return PI * square(radius);
}

// Not exported, so other files cannot use it.
function square(value: number): number {
    return value * value;
}
