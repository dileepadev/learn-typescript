// 07-modules-and-libraries/exercises.ts
//
// Add the imports you need and replace each "throw" with your own code, then
// run: npm run practice -- 07

import type { Point } from "./lib/geometry";

// 1. Return the total length of a path through the points.
//    Use the distance function from ./lib/geometry.
export function pathLength(points: Point[]): number {
    throw new Error("Not implemented yet");
}

// 2. Return the file name without its folder and extension, so
//    "photos/cat.png" becomes "cat". Use the node:path module.
export function baseName(filePath: string): string {
    throw new Error("Not implemented yet");
}

// 3. Parse JSON text into a product. Use zod to check that 'name' is a string
//    and 'price' is a positive number. Throw an error if anything is wrong.
export function parseProduct(json: string): { name: string; price: number } {
    throw new Error("Not implemented yet");
}
