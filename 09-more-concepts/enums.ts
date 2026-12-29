// 09-more-concepts/enums.ts

// 1. Numeric enums count up from 0
enum Direction {
    Up,
    Down,
    Left,
    Right,
}

const heading: Direction = Direction.Left;
console.log("value:", heading, "name:", Direction[heading]); // 2 and "Left"

// 2. You can choose the numbers
enum HttpStatus {
    Ok = 200,
    NotFound = 404,
}

console.log("status:", HttpStatus.NotFound);

// 3. String enums are easier to read in logs and saved data
enum Level {
    Info = "INFO",
    Error = "ERROR",
}

function log(level: Level, message: string): void {
    console.log(`${level}: ${message}`);
}

log(Level.Info, "Server started");
// log("INFO", "Server started"); // Error: '"INFO"' is not assignable to parameter of type 'Level'.

// 4. The alternative: a union of literal types
// Nothing is added to the compiled JavaScript, and callers can pass plain strings.
type Size = "small" | "medium" | "large";

function price(size: Size): number {
    return { small: 2, medium: 3, large: 4 }[size];
}

console.log("medium:", price("medium"));

// 5. When you also need the values as a list, derive the type from an array
const colors = ["red", "green", "blue"] as const;
type Color = (typeof colors)[number]; // "red" | "green" | "blue"

function isColor(text: string): text is Color {
    return (colors as readonly string[]).includes(text);
}

console.log("is a color:", isColor("green"), isColor("pink"));
