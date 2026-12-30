// 01-basic-concepts/exercises.ts
//
// Replace each "throw" with your own code, then run: npm run practice -- 01

// 1. Convert a temperature from Celsius to Fahrenheit (F = C * 9 / 5 + 32).
export function celsiusToFahrenheit(celsius: number): number {
    throw new Error("Not implemented yet");
}

// 2. Return "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz"
//    for multiples of both, and the number itself as a string otherwise.
export function fizzBuzz(value: number): string {
    throw new Error("Not implemented yet");
}

// 3. Count the vowels (a, e, i, o, u) in a text. Ignore case.
export function countVowels(text: string): number {
    throw new Error("Not implemented yet");
}

// 4. Return a function that multiplies its argument by the given factor.
export function createMultiplier(factor: number): (value: number) => number {
    throw new Error("Not implemented yet");
}

// 5. Return "Sara from Galle", or "Sara from an unknown city" when the city is
//    missing.
export type Person = { name: string; address?: { city?: string } };

export function introduce(person: Person): string {
    throw new Error("Not implemented yet");
}
