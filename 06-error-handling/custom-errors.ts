// 06-error-handling/custom-errors.ts

// 1. A custom error can carry extra information
class ValidationError extends Error {
    constructor(
        message: string,
        readonly field: string,
    ) {
        super(message);
        this.name = "ValidationError";
    }
}

class NotFoundError extends Error {
    constructor(what: string) {
        super(`${what} was not found.`);
        this.name = "NotFoundError";
    }
}

function parseAge(text: string): number {
    const age = Number(text);

    if (text.trim() === "" || !Number.isInteger(age) || age < 0) {
        throw new ValidationError(`"${text}" is not a valid age.`, "age");
    }

    return age;
}

// 2. instanceof tells the errors apart
function handle(action: () => unknown): void {
    try {
        console.log("result:", action());
    } catch (error) {
        if (error instanceof ValidationError) {
            console.log(`${error.name} in "${error.field}": ${error.message}`);
        } else if (error instanceof NotFoundError) {
            console.log(`${error.name}: ${error.message}`);
        } else {
            throw error;
        }
    }
}

handle(() => parseAge("42"));
handle(() => parseAge("abc"));
handle(() => {
    throw new NotFoundError("User 7");
});

// 3. 'cause' keeps the original error when you throw a clearer one
function loadSettings(text: string): unknown {
    try {
        return JSON.parse(text);
    } catch (error) {
        throw new Error("The settings could not be loaded.", { cause: error });
    }
}

try {
    loadSettings("{broken");
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message, "Caused by a", (error.cause as Error).name);
    }
}

// 4. Returning errors instead of throwing them
// The return type shows that the function can fail, and the compiler makes the
// caller check 'ok' before using the value.
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function safeParseAge(text: string): Result<number> {
    try {
        return { ok: true, value: parseAge(text) };
    } catch (error) {
        if (error instanceof ValidationError) return { ok: false, error: error.message };
        throw error;
    }
}

for (const text of ["30", "-5"]) {
    const result = safeParseAge(text);
    console.log(result.ok ? `age: ${result.value}` : `error: ${result.error}`);
}
