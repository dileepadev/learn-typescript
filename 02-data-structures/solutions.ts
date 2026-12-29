// 02-data-structures/solutions.ts

export function average(values: number[]): number {
    if (values.length === 0) return 0;
    return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function countWords(text: string): Map<string, number> {
    const counts = new Map<string, number>();

    for (const word of text.toLowerCase().split(" ")) {
        if (word === "") continue; // left over from repeated spaces
        counts.set(word, (counts.get(word) ?? 0) + 1);
    }

    return counts;
}

export function intersection(first: number[], second: number[]): number[] {
    const lookup = new Set(second);
    return [...new Set(first)].filter((value) => lookup.has(value));
}

export function swap(pair: [string, number]): [number, string] {
    const [text, value] = pair;
    return [value, text];
}
