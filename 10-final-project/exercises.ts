// 10-final-project/exercises.ts
//
// Build the expense tracker one step at a time. README.md explains each step.
// Check your work with: npm run practice -- 10

import type { Category, Expense } from "./lib/expense";

// 1. "4.5" -> 450. Throw an InputError unless the text is a positive amount
//    with at most two decimals.
export function parseAmount(text: string): number {
    throw new Error("Not implemented yet");
}

// 2. 1205 -> "$12.05"
export function formatMoney(cents: number): string {
    throw new Error("Not implemented yet");
}

// 3. A type guard: true when the text is one of the categories.
export function isCategory(text: string): text is Category {
    throw new Error("Not implemented yet");
}

// 4. Add up the cents for each category that has at least one expense.
export function totalsByCategory(expenses: readonly Expense[]): Map<Category, number> {
    throw new Error("Not implemented yet");
}

// 5. One line for each category, highest total first, then a "Total" line.
//    Pad names to 12 characters at the end and amounts to 10 at the start.
//    Return "No expenses yet." when the list is empty.
export function formatReport(expenses: readonly Expense[]): string {
    throw new Error("Not implemented yet");
}

// 6. Read the expenses from a JSON file and check them with zod.
//    A missing file means there are no expenses yet. Anything else that goes
//    wrong is an error.
export async function loadExpenses(filePath: string): Promise<Expense[]> {
    throw new Error("Not implemented yet");
}

// 7. Save the expenses as JSON.
export async function saveExpenses(filePath: string, expenses: readonly Expense[]): Promise<void> {
    throw new Error("Not implemented yet");
}

// 8. Run a command, such as ["add", "4.50", "food", "Lunch"], and return the
//    text to show. README.md lists every command and its output.
export async function runCommand(args: readonly string[], filePath: string): Promise<string> {
    throw new Error("Not implemented yet");
}
