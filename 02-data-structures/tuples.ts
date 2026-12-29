// 02-data-structures/tuples.ts

// 1. A tuple is an array with a fixed length and a type for each position
const user: [string, number] = ["Nimal", 28];
// const wrong: [string, number] = [28, "Nimal"]; // Error: the types are in the wrong order.
console.log(`${user[0]} is ${user[1]}`);

// 2. Destructuring gives the positions names
const [userName, userAge] = user;
console.log("destructured:", userName, userAge);

// 3. Labels document each position. They do not change how the tuple works.
type Range = [start: number, end: number];
const officeHours: Range = [9, 17];
console.log("hours open:", officeHours[1] - officeHours[0]);

// 4. Tuples are handy for returning more than one value
function minMax(values: number[]): [min: number, max: number] {
    return [Math.min(...values), Math.max(...values)];
}

const [min, max] = minMax([4, 9, 2]);
console.log("min:", min, "max:", max);

// 5. Optional and rest elements
type Rgb = [red: number, green: number, blue: number, alpha?: number];
const solid: Rgb = [255, 0, 0];
const transparent: Rgb = [255, 0, 0, 0.5];
console.log("lengths:", solid.length, transparent.length);

type Command = [name: string, ...args: string[]];
const command: Command = ["git", "commit", "-m"];
console.log("command:", command);

// 6. Readonly tuples
// 'as const' makes every element readonly and keeps its exact value as the type.
const origin = [0, 0] as const; // readonly [0, 0]
// origin[0] = 1; // Error: Cannot assign to '0' because it is a read-only property.
console.log("origin:", origin);

// 7. Object.entries returns an array of [key, value] tuples
for (const [key, value] of Object.entries({ width: 10, height: 20 })) {
    console.log(`${key}: ${value}`);
}
