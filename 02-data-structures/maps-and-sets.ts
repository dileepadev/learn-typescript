// 02-data-structures/maps-and-sets.ts

// 1. A Map stores key-value pairs, and a key can be of any type
const ages = new Map<string, number>([
    ["Nimal", 28],
    ["Sara", 34],
]);

ages.set("Ravi", 22);
ages.set("Nimal", 29); // setting an existing key replaces its value
console.log("size:", ages.size, "has Sara:", ages.has("Sara"));

// 2. get() returns 'number | undefined' because the key may be missing
const age = ages.get("Kamal");
console.log("Kamal:", age ?? "unknown");

// 3. Looping over a Map keeps the order in which keys were added
for (const [name, value] of ages) {
    console.log(`${name} is ${value}`);
}

ages.delete("Sara");
console.log("keys:", [...ages.keys()], "values:", [...ages.values()]);

// 4. Counting with a Map
const words = ["red", "blue", "red", "green", "red"];
const counts = new Map<string, number>();

for (const word of words) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
}

console.log("counts:", counts);

// 5. A Set stores each value once
const tags = new Set<string>(["ts", "node", "ts"]);
tags.add("web");
tags.add("node"); // already there, so nothing changes
console.log("tags:", tags, "size:", tags.size);

// 6. Removing duplicates from an array
const unique = [...new Set([1, 1, 2, 3, 3])];
console.log("unique:", unique);

// 7. Combining sets
// Node.js 22 also has built-in methods for this, such as union() and intersection().
const frontend = new Set(["TypeScript", "CSS", "HTML"]);
const backend = new Set(["TypeScript", "SQL"]);

const either = new Set([...frontend, ...backend]);
const both = new Set([...frontend].filter((skill) => backend.has(skill)));
console.log("either:", either);
console.log("both:", both);

// 8. Objects are compared by reference, not by content
const points = new Set([{ x: 1 }, { x: 1 }]);
console.log("two equal-looking objects:", points.size); // 2
