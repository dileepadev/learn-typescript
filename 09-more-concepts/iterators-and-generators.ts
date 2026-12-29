// 09-more-concepts/iterators-and-generators.ts

// 1. A generator produces values one at a time
// 'function*' creates it, and 'yield' hands over a value and pauses.
function* countTo(limit: number): Generator<number> {
    for (let i = 1; i <= limit; i++) {
        yield i;
    }
}

for (const value of countTo(3)) {
    console.log("value:", value);
}

console.log("as an array:", [...countTo(5)]);

// 2. next() asks for one value at a time
const counter = countTo(1);
console.log(counter.next()); // { value: 1, done: false }
console.log(counter.next()); // { value: undefined, done: true }

// 3. Generators are lazy, so they can even be endless
function* fibonacci(): Generator<number> {
    let [a, b] = [0, 1];

    while (true) {
        yield a;
        [a, b] = [b, a + b];
    }
}

function* take<T>(items: Iterable<T>, count: number): Generator<T> {
    if (count <= 0) return;
    let taken = 0;

    for (const item of items) {
        yield item;
        if (++taken === count) return;
    }
}

console.log("fibonacci:", [...take(fibonacci(), 10)]);

// 4. Your own objects can work with for...of
// They need a method named [Symbol.iterator].
class Playlist implements Iterable<string> {
    constructor(private songs: string[]) {}

    *[Symbol.iterator](): Generator<string> {
        yield* this.songs; // yield* passes on every value of another iterable
    }
}

for (const song of new Playlist(["Intro", "Finale"])) {
    console.log("song:", song);
}

// 5. Async generators work with 'for await'
async function* pages(): AsyncGenerator<string> {
    for (const page of ["page 1", "page 2"]) {
        await new Promise((resolve) => setTimeout(resolve, 5));
        yield page;
    }
}

async function main(): Promise<void> {
    for await (const page of pages()) {
        console.log("loaded:", page);
    }
}

main();
