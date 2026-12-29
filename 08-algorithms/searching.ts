// 08-algorithms/searching.ts

// 1. Linear search - O(n)
// Check every item in turn. Works on any array.
function linearSearch<T>(items: readonly T[], target: T): number {
    for (let i = 0; i < items.length; i++) {
        if (items[i] === target) return i;
    }

    return -1;
}

const names = ["Ravi", "Sara", "Nimal"];
console.log("linear:", linearSearch(names, "Nimal"), linearSearch(names, "Kamal"));

// 2. Binary search - O(log n)
// Look in the middle and drop the half that cannot hold the target.
// The array must already be sorted.
function binarySearch(sorted: readonly number[], target: number): number {
    let low = 0;
    let high = sorted.length - 1;

    while (low <= high) {
        const middle = Math.floor((low + high) / 2);

        if (sorted[middle] === target) return middle;

        if (sorted[middle] < target) {
            low = middle + 1;
        } else {
            high = middle - 1;
        }
    }

    return -1;
}

const sorted = [1, 4, 9, 16, 25, 36, 49];
console.log("binary:", binarySearch(sorted, 25), binarySearch(sorted, 26));

// 3. Why it matters: counting the steps for a million items
function countBinarySteps(size: number): number {
    let steps = 0;

    for (let remaining = size; remaining > 0; remaining = Math.floor(remaining / 2)) {
        steps++;
    }

    return steps;
}

console.log("linear steps, worst case:", 1_000_000);
console.log("binary steps, worst case:", countBinarySteps(1_000_000));

// 4. Depth-first and breadth-first search
// A graph lists the neighbours of each node.
type Graph = Record<string, string[]>;

const graph: Graph = {
    A: ["B", "C"],
    B: ["D"],
    C: ["D", "E"],
    D: ["F"],
    E: ["F"],
    F: [],
};

// Depth-first follows one path to its end before it tries the next one.
function depthFirst(graph: Graph, node: string, visited = new Set<string>()): string[] {
    if (visited.has(node)) return [];
    visited.add(node);
    return [node, ...graph[node].flatMap((next) => depthFirst(graph, next, visited))];
}

// Breadth-first visits all the nearest nodes first, so the first path that
// reaches the goal is a shortest one.
function shortestPath(graph: Graph, start: string, goal: string): string[] | null {
    const queue: string[][] = [[start]];
    const visited = new Set([start]);

    for (const path of queue) {
        const node = path[path.length - 1];
        if (node === goal) return path;

        for (const next of graph[node]) {
            if (visited.has(next)) continue;
            visited.add(next);
            queue.push([...path, next]); // the loop also reaches items added here
        }
    }

    return null;
}

console.log("depth-first:", depthFirst(graph, "A"));
console.log("shortest path from A to F:", shortestPath(graph, "A", "F"));
console.log("shortest path from F to A:", shortestPath(graph, "F", "A"));
