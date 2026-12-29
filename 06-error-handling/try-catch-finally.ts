// 06-error-handling/try-catch-finally.ts

// 1. throw stops the function, catch handles the error
function divide(a: number, b: number): number {
    if (b === 0) throw new Error("Cannot divide by zero.");
    return a / b;
}

try {
    console.log("divide:", divide(10, 2));
    console.log("divide:", divide(1, 0));
    console.log("This line never runs.");
} catch (error) {
    // 2. The caught value is 'unknown', because JavaScript can throw anything.
    // Check it before you use it.
    if (error instanceof Error) {
        console.log("caught:", error.message);
    }
}

// 3. finally always runs, with or without an error
function readConfig(text: string): unknown {
    console.log("open");

    try {
        return JSON.parse(text);
    } catch {
        // The error itself is not needed here, so it can be left out.
        return null;
    } finally {
        console.log("close"); // runs before the function returns
    }
}

console.log("valid:", readConfig('{"debug": true}'));
console.log("invalid:", readConfig("{oops"));

// 4. Built-in error types
function describeError(action: () => void): string {
    try {
        action();
        return "no error";
    } catch (error) {
        if (error instanceof SyntaxError) return "SyntaxError";
        if (error instanceof RangeError) return "RangeError";
        if (error instanceof TypeError) return "TypeError";
        throw error; // 5. Rethrow what you cannot handle
    }
}

console.log(describeError(() => JSON.parse("{")));
console.log(describeError(() => new Array(-1)));
console.log(describeError(() => (null as any).name));

// 6. Turning any thrown value into a message
function toMessage(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
}

try {
    throw "just a string"; // allowed, but an Error is better: it has a stack trace
} catch (error) {
    console.log("message:", toMessage(error));
}

// 7. Errors in async code
// 'await' turns a rejected promise into an error that try/catch can handle.
async function loadUser(id: number): Promise<string> {
    if (id < 0) throw new Error(`Invalid id: ${id}`);
    return `user ${id}`;
}

async function main(): Promise<void> {
    try {
        console.log("loaded:", await loadUser(1));
        console.log("loaded:", await loadUser(-1));
    } catch (error) {
        console.log("async error:", toMessage(error));
    }
}

main();
