// 07-modules-and-libraries/solutions.ts

import path from "node:path";
import { z } from "zod";
import { distance, type Point } from "./lib/geometry";

export function pathLength(points: Point[]): number {
    let total = 0;

    for (let i = 1; i < points.length; i++) {
        total += distance(points[i - 1], points[i]);
    }

    return total;
}

export function baseName(filePath: string): string {
    return path.parse(filePath).name;
}

const productSchema = z.object({
    name: z.string(),
    price: z.number().positive(),
});

export function parseProduct(json: string): { name: string; price: number } {
    return productSchema.parse(JSON.parse(json));
}
