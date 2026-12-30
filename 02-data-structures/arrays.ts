// 02-data-structures/arrays.ts

// 1. Creating and reading arrays
const numbers: number[] = [5, 3, 8, 1];
console.log("first:", numbers[0], "last:", numbers.at(-1), "length:", numbers.length);

// 2. Adding and removing items changes the array itself
numbers.push(9); // add to the end
numbers.unshift(0); // add to the start
const last = numbers.pop(); // remove from the end; type is 'number | undefined'
console.log("after push, unshift and pop:", numbers, "removed:", last);

// 3. map, filter and reduce return something new
const doubled = numbers.map((n) => n * 2);
const large = numbers.filter((n) => n > 2);
const total = numbers.reduce((sum, n) => sum + n, 0);
console.log("doubled:", doubled);
console.log("large:", large);
console.log("total:", total);

// 4. Searching
console.log("includes 8:", numbers.includes(8));
console.log("find > 4:", numbers.find((n) => n > 4));
console.log("index of 3:", numbers.indexOf(3));
console.log("some > 7:", numbers.some((n) => n > 7), "every > 7:", numbers.every((n) => n > 7));

// 5. Sorting
// Without a compare function, sort() compares items as strings.
console.log("default sort:", [10, 9, 1].sort()); // [1, 10, 9]
console.log("numeric sort:", [10, 9, 1].sort((a, b) => a - b)); // [1, 9, 10]

// sort() changes the array itself. toSorted() returns a sorted copy.
const sortedCopy = numbers.toSorted((a, b) => a - b);
console.log("sorted copy:", sortedCopy, "original:", numbers);

// 6. Spread and destructuring
const copy = [...numbers, 100];
const [first, second, ...others] = copy;
console.log("destructured:", first, second, others);

// 7. Arrays of objects
interface Student {
    name: string;
    score: number;
}

const students: Student[] = [
    { name: "Nimal", score: 82 },
    { name: "Sara", score: 47 },
    { name: "Ravi", score: 91 },
];

const passed = students.filter((student) => student.score >= 50).map((student) => student.name);
console.log("passed:", passed);

// 8. Readonly arrays cannot be changed
const weekend: readonly string[] = ["Saturday", "Sunday"];
// weekend.push("Friday"); // Error: Property 'push' does not exist on type 'readonly string[]'.
console.log("weekend:", weekend);

// 9. Two-dimensional arrays
const grid: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
];
console.log("row 1, column 2:", grid[1][2], "flat:", grid.flat());
