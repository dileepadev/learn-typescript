// 01-basic-concepts/control-flow.ts

// 1. if / else
const temperature: number = 31;

if (temperature > 30) {
    console.log("It is hot.");
} else if (temperature > 20) {
    console.log("It is warm.");
} else {
    console.log("It is cool.");
}

// 2. Conditional (ternary) operator
const label: string = temperature > 30 ? "hot" : "not hot";
console.log(`Label: ${label}`);

// 3. switch
function dayType(day: string): string {
    switch (day) {
        case "Saturday":
        case "Sunday":
            return "weekend";
        default:
            return "weekday";
    }
}

console.log(`Sunday is a ${dayType("Sunday")}.`);

// 4. for loop
for (let i = 1; i <= 3; i++) {
    console.log(`for: ${i}`);
}

// 5. for...of gives the values of an array (or any other iterable)
const languages: string[] = ["TypeScript", "Python", "Go"];

for (const language of languages) {
    console.log(`for...of: ${language}`);
}

// 6. for...in gives the keys of an object
const stock: Record<string, number> = { apples: 4, pears: 7 };

for (const item in stock) {
    console.log(`for...in: ${item} = ${stock[item]}`);
}

// 7. while checks first, do...while runs at least once
let countdown = 3;

while (countdown > 0) {
    console.log(`while: ${countdown}`);
    countdown--;
}

do {
    console.log("do...while: runs once even though countdown is 0");
} while (countdown > 0);

// 8. break leaves the loop, continue skips to the next round
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    if (i > 5) break;
    console.log(`odd number: ${i}`);
}
