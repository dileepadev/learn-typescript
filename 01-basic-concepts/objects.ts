// 01-basic-concepts/objects.ts

// 1. An object groups related values
const book: { title: string; pages: number } = { title: "Dune", pages: 412 };
console.log(`${book.title} has ${book.pages} pages`);

// 2. A type alias gives a type a name, so you can use it again
type User = {
    readonly id: number; // cannot be changed later
    name: string;
    nickname?: string; // optional: may be missing
    address?: { city: string };
};

const nimal: User = { id: 1, name: "Nimal", address: { city: "Kandy" } };
const sara: User = { id: 2, name: "Sara", nickname: "Sar" };

nimal.name = "Nimal Perera";
// nimal.id = 5; // Error: Cannot assign to 'id' because it is a read-only property.
// const ravi: User = { id: 3 }; // Error: Property 'name' is missing.
console.log("names:", nimal.name, "and", sara.name);

// 3. ?. stops at a missing value instead of crashing
console.log("city:", nimal.address?.city, sara.address?.city); // Kandy undefined

// 4. ?? gives a fallback for null and undefined
console.log("nickname:", nimal.nickname ?? "none", sara.nickname ?? "none");

// 5. ?? and || are different
// || also replaces 0, "" and false, which are often real values.
const settings: { volume?: number } = { volume: 0 };
console.log("with ??:", settings.volume ?? 50, "with ||:", settings.volume || 50);

// 6. Destructuring takes properties out of an object
const { name, nickname = "no nickname" } = nimal;
console.log("destructured:", name, "/", nickname);

function describe({ id, name }: User): string {
    return `#${id} ${name}`;
}

console.log("describe:", describe(sara));

// 7. Spread copies an object, and later properties win
const renamed: User = { ...sara, name: "Sara Silva" };
console.log("copy:", renamed.name, "original:", sara.name);

// 8. Variables hold a reference to an object, not a copy
const first = { score: 1 };
const second = first;
second.score = 99;
console.log("same object:", first.score); // 99

const lookalike = { score: 99 };
console.log("equal to a lookalike:", first === lookalike); // false

// 9. Listing keys, values and pairs
console.log("keys:", Object.keys(book));
console.log("values:", Object.values(book));

for (const [key, value] of Object.entries(book)) {
    console.log(`${key} = ${value}`);
}
