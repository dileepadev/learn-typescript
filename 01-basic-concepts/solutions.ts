// 01-basic-concepts/solutions.ts

import type { Person } from "./exercises";

export function celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9) / 5 + 32;
}

export function fizzBuzz(value: number): string {
    // Check 15 first: a multiple of both would otherwise stop at "Fizz".
    if (value % 15 === 0) return "FizzBuzz";
    if (value % 3 === 0) return "Fizz";
    if (value % 5 === 0) return "Buzz";
    return String(value);
}

export function countVowels(text: string): number {
    let count = 0;

    for (const character of text.toLowerCase()) {
        if ("aeiou".includes(character)) count++;
    }

    return count;
}

export function createMultiplier(factor: number): (value: number) => number {
    return (value) => value * factor;
}

export function introduce(person: Person): string {
    return `${person.name} from ${person.address?.city ?? "an unknown city"}`;
}
