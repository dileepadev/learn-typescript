// 04-type-system/advanced-types.ts
//
// This is the hardest file in the course. You will read types like these more
// often than you write them, so skip it on your first visit if you like.

// 1. typeof and indexed access read types from code you already have
const config = { host: "localhost", port: 8080, tags: ["dev", "local"] };

type Config = typeof config; // { host: string; port: number; tags: string[] }
type Port = Config["port"]; // number
type Tag = Config["tags"][number]; // string, the type of one array item

const port: Port = 3000;
const tag: Tag = "test";
console.log("indexed:", port, tag);

// 2. A mapped type builds a new type from each property of another
type Flags<T> = { [Key in keyof T]: boolean };

const changed: Flags<Config> = { host: false, port: true, tags: false };
console.log("changed:", changed);

// 3. A minus sign removes 'readonly' or '?'
type Draft = { readonly id: number; title?: string };
type Editable<T> = { -readonly [Key in keyof T]-?: T[Key] };

const post: Editable<Draft> = { id: 1, title: "Hello" }; // title is required now
post.id = 2; // and id can be changed
console.log("editable:", post);

// 4. Template literal types build text out of other types
type Side = "top" | "bottom";
type Margin = `margin-${Side}`; // "margin-top" | "margin-bottom"

const margin: Margin = "margin-top";
// const wrong: Margin = "margin-left"; // Error: '"margin-left"' is not assignable to type 'Margin'.
console.log("margin:", margin);

// 5. 'as' renames the keys of a mapped type
type Getters<T> = { [Key in keyof T & string as `get${Capitalize<Key>}`]: () => T[Key] };

const getters: Getters<{ name: string; age: number }> = {
    getName: () => "Sara",
    getAge: () => 34,
};
console.log("getters:", getters.getName(), getters.getAge());

// 6. A conditional type chooses between two types
type Label<T> = T extends number ? "number" : "something else";

const forNumber: Label<42> = "number";
const forText: Label<"hi"> = "something else";
console.log("labels:", forNumber, "/", forText);

// 7. 'infer' captures part of a type while it is being checked
type ItemOf<T> = T extends (infer Item)[] ? Item : never;

const item: ItemOf<string[]> = "one item"; // string
console.log("item:", item);

// 8. A type can refer to itself, which suits nested data
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const data: Json = { name: "Sara", scores: [90, 85], address: { city: "Galle" } };
console.log("json:", JSON.stringify(data));
