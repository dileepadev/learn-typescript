// 08-algorithms/sorting.ts
//
// In real code, use the built-in sort(). Writing these by hand is a good way to
// learn how algorithms work and how to compare them.

// A compare function returns a negative number when a comes first, a positive
// number when b comes first, and 0 when the order does not matter.
type Compare<T> = (a: T, b: T) => number;

// Each function sorts a copy, so the original array stays the same.

// 1. Bubble sort - O(n²)
// Swap neighbours that are in the wrong order until no swap is needed.
function bubbleSort<T>(items: readonly T[], compare: Compare<T>): T[] {
    const result = [...items];

    for (let end = result.length - 1; end > 0; end--) {
        let swapped = false;

        for (let i = 0; i < end; i++) {
            if (compare(result[i], result[i + 1]) > 0) {
                [result[i], result[i + 1]] = [result[i + 1], result[i]];
                swapped = true;
            }
        }

        if (!swapped) break; // already sorted
    }

    return result;
}

// 2. Selection sort - O(n²)
// Find the smallest remaining item and move it to the front.
function selectionSort<T>(items: readonly T[], compare: Compare<T>): T[] {
    const result = [...items];

    for (let start = 0; start < result.length - 1; start++) {
        let smallest = start;

        for (let i = start + 1; i < result.length; i++) {
            if (compare(result[i], result[smallest]) < 0) smallest = i;
        }

        [result[start], result[smallest]] = [result[smallest], result[start]];
    }

    return result;
}

// 3. Insertion sort - O(n²), but fast when the items are almost sorted
// Take each item and slide it back to its place among the sorted ones.
function insertionSort<T>(items: readonly T[], compare: Compare<T>): T[] {
    const result = [...items];

    for (let i = 1; i < result.length; i++) {
        const current = result[i];
        let position = i;

        while (position > 0 && compare(result[position - 1], current) > 0) {
            result[position] = result[position - 1];
            position--;
        }

        result[position] = current;
    }

    return result;
}

// 4. Merge sort - O(n log n)
// Split the items in half, sort each half, then merge the two sorted halves.
function mergeSort<T>(items: readonly T[], compare: Compare<T>): T[] {
    if (items.length <= 1) return [...items];

    const middle = Math.floor(items.length / 2);
    const left = mergeSort(items.slice(0, middle), compare);
    const right = mergeSort(items.slice(middle), compare);

    const merged: T[] = [];
    let l = 0;
    let r = 0;

    while (l < left.length && r < right.length) {
        // '<=' keeps equal items in their original order (a "stable" sort).
        merged.push(compare(left[l], right[r]) <= 0 ? left[l++] : right[r++]);
    }

    return [...merged, ...left.slice(l), ...right.slice(r)];
}

// 5. Quick sort - O(n log n) on average, O(n²) at worst
// Pick a pivot, then sort the smaller and the larger items separately.
function quickSort<T>(items: readonly T[], compare: Compare<T>): T[] {
    if (items.length <= 1) return [...items];

    const pivot = items[Math.floor(items.length / 2)];
    const smaller = items.filter((item) => compare(item, pivot) < 0);
    const equal = items.filter((item) => compare(item, pivot) === 0);
    const larger = items.filter((item) => compare(item, pivot) > 0);

    return [...quickSort(smaller, compare), ...equal, ...quickSort(larger, compare)];
}

const numbers = [42, 7, 19, 7, 3, 88, 1];
const ascending: Compare<number> = (a, b) => a - b;

console.log("original: ", numbers.join(" "));
console.log("bubble:   ", bubbleSort(numbers, ascending).join(" "));
console.log("selection:", selectionSort(numbers, ascending).join(" "));
console.log("insertion:", insertionSort(numbers, ascending).join(" "));
console.log("merge:    ", mergeSort(numbers, ascending).join(" "));
console.log("quick:    ", quickSort(numbers, ascending).join(" "));

// 6. The compare function decides the order
const people = [
    { name: "Sara", age: 34 },
    { name: "Nimal", age: 28 },
    { name: "Ravi", age: 34 },
];

const byAge = mergeSort(people, (a, b) => a.age - b.age);
const byName = mergeSort(people, (a, b) => a.name.localeCompare(b.name));
console.log("by age: ", byAge.map((person) => person.name));
console.log("by name:", byName.map((person) => person.name));

// 7. The built-in way
console.log("built-in:", [...numbers].sort(ascending).join(" "));
