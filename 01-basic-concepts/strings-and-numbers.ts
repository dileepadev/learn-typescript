// 01-basic-concepts/strings-and-numbers.ts

// 1. Template literals put values inside text
const product = "Notebook";
const price = 3.5;
console.log(`${product} costs ${price}`);

// 2. Common string methods
// Strings never change. Each method returns a new one.
const title = "  Learn TypeScript  ";
const trimmed = title.trim();
console.log("trim:", trimmed, "length:", trimmed.length);
console.log("upper:", trimmed.toUpperCase(), "lower:", trimmed.toLowerCase());
console.log("includes:", trimmed.includes("Type"), "starts with:", trimmed.startsWith("Learn"));
console.log("replace:", trimmed.replace("Learn", "Enjoy"));
console.log("slice:", trimmed.slice(0, 5), "first character:", trimmed[0]);

// 3. Splitting and joining
const words = trimmed.split(" ");
console.log("split:", words, "join:", words.join("-"));

// 4. Padding lines up text
console.log("pad:", "7".padStart(3, "0"), "|" + "left".padEnd(8) + "|");

// 5. Arithmetic
console.log("divide:", 7 / 2, "remainder:", 7 % 2, "power:", 2 ** 3);
console.log("round:", Math.round(2.6), "down:", Math.floor(2.6), "up:", Math.ceil(2.1));

// 6. Text to number
// Number() returns NaN ("not a number") when the text is not a number.
console.log("Number:", Number("42") + 1, Number("abc"));
console.log("is NaN:", Number.isNaN(Number("abc")));

// 7. Number to text
console.log("toFixed:", (3.14159).toFixed(2), "String:", String(42));

// 8. Decimals are not always exact
// For money, count in the smallest unit, such as cents.
console.log("0.1 + 0.2:", 0.1 + 0.2); // 0.30000000000000004
console.log("in cents:", (10 + 20) / 100);

// 9. Compare with ===
// It checks the value and the type. The older == converts types first.
const answer: unknown = "5";
console.log("===:", answer === 5, "==:", answer == 5);
