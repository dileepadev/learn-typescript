// 08-algorithms/solutions.ts

export function sortNumbers(numbers: readonly number[]): number[] {
    if (numbers.length <= 1) return [...numbers];

    const middle = Math.floor(numbers.length / 2);
    const left = sortNumbers(numbers.slice(0, middle));
    const right = sortNumbers(numbers.slice(middle));

    const merged: number[] = [];
    let l = 0;
    let r = 0;

    while (l < left.length && r < right.length) {
        merged.push(left[l] <= right[r] ? left[l++] : right[r++]);
    }

    return [...merged, ...left.slice(l), ...right.slice(r)];
}

export function firstIndexOf(sorted: readonly number[], target: number): number {
    let low = 0;
    let high = sorted.length;

    // Afterwards, 'low' is the first position whose item is not below the target.
    while (low < high) {
        const middle = Math.floor((low + high) / 2);

        if (sorted[middle] < target) {
            low = middle + 1;
        } else {
            high = middle;
        }
    }

    return sorted[low] === target ? low : -1;
}

export function twoSum(numbers: readonly number[], target: number): [number, number] | null {
    const seen = new Map<number, number>(); // number -> index

    for (let i = 0; i < numbers.length; i++) {
        const match = seen.get(target - numbers[i]);
        if (match !== undefined) return [match, i]; // 0 is a valid index
        seen.set(numbers[i], i);
    }

    return null;
}
