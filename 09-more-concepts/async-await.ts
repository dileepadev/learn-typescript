// 09-more-concepts/async-await.ts

// 1. A Promise is a value that arrives later
function wait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

// 2. An async function always returns a Promise
async function fetchPrice(product: string, delay: number): Promise<number> {
    await wait(delay); // stands in for a slow network request
    if (product === "unknown") throw new Error("No such product");
    return product.length;
}

async function main(): Promise<void> {
    // 3. 'await' pauses this function, not the whole program
    console.log("price:", await fetchPrice("pen", 10));

    // 4. One after the other: the waiting times add up
    const start = performance.now();
    await fetchPrice("book", 50);
    await fetchPrice("lamp", 50);
    const oneByOne = performance.now() - start;

    // 5. At the same time: only as slow as the slowest one
    const parallelStart = performance.now();
    const [book, lamp] = await Promise.all([fetchPrice("book", 50), fetchPrice("lamp", 50)]);
    const together = performance.now() - parallelStart;
    console.log("prices:", book, lamp, "Promise.all was faster:", together < oneByOne);

    // 6. Promise.all fails if one promise fails. Promise.allSettled reports on each.
    const results = await Promise.allSettled([fetchPrice("desk", 5), fetchPrice("unknown", 5)]);

    for (const result of results) {
        console.log(result.status === "fulfilled" ? `ok: ${result.value}` : `failed: ${result.reason.message}`);
    }

    // 7. Promise.race settles with the first promise, which makes a simple timeout
    const winner = await Promise.race([
        fetchPrice("sofa", 100),
        wait(10).then(() => "timed out" as const),
    ]);
    console.log("race:", winner); // number | "timed out"
}

// 8. The rest of the file does not wait for main()
main();
console.log("This line is printed first.");
