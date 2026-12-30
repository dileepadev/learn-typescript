// 10-final-project/solutions.ts

import { readFile, writeFile } from "node:fs/promises";
import { z } from "zod";
import { categories, InputError, usage, type Category, type Expense } from "./lib/expense";

export function parseAmount(text: string): number {
    if (!/^\d+(\.\d{1,2})?$/.test(text)) {
        throw new InputError(`"${text}" is not a valid amount. Try something like 4.50`);
    }

    // 4.35 * 100 is 434.99999999999994, so the result has to be rounded.
    const cents = Math.round(Number(text) * 100);
    if (cents === 0) throw new InputError("The amount must be more than zero.");
    return cents;
}

export function formatMoney(cents: number): string {
    return `$${(cents / 100).toFixed(2)}`;
}

export function isCategory(text: string): text is Category {
    return (categories as readonly string[]).includes(text);
}

export function totalsByCategory(expenses: readonly Expense[]): Map<Category, number> {
    const totals = new Map<Category, number>();

    for (const { category, cents } of expenses) {
        totals.set(category, (totals.get(category) ?? 0) + cents);
    }

    return totals;
}

export function formatReport(expenses: readonly Expense[]): string {
    if (expenses.length === 0) return "No expenses yet.";

    const formatLine = (name: string, cents: number): string =>
        name.padEnd(12) + formatMoney(cents).padStart(10);

    const total = expenses.reduce((sum, expense) => sum + expense.cents, 0);
    const lines = [...totalsByCategory(expenses)]
        .sort(([, a], [, b]) => b - a)
        .map(([category, cents]) => formatLine(category, cents));

    return [...lines, formatLine("Total", total)].join("\n");
}

const expensesSchema = z.array(
    z.object({
        id: z.number().int().positive(),
        cents: z.number().int().positive(),
        category: z.enum(categories),
        note: z.string(),
    }),
);

export async function loadExpenses(filePath: string): Promise<Expense[]> {
    let text: string;

    try {
        text = await readFile(filePath, "utf8");
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
        throw error;
    }

    return expensesSchema.parse(JSON.parse(text));
}

export async function saveExpenses(filePath: string, expenses: readonly Expense[]): Promise<void> {
    await writeFile(filePath, JSON.stringify(expenses, null, 2));
}

async function addExpense(args: readonly string[], filePath: string): Promise<string> {
    const [amount = "", category = "", ...words] = args;
    const cents = parseAmount(amount);

    if (!isCategory(category)) {
        throw new InputError(`"${category}" is not a category. Use one of: ${categories.join(", ")}`);
    }

    const expenses = await loadExpenses(filePath);
    // One more than the highest id, so a number is never used twice in the list.
    const id = Math.max(0, ...expenses.map((expense) => expense.id)) + 1;
    const note = words.join(" ");

    await saveExpenses(filePath, [...expenses, { id, cents, category, note }]);
    return `Added #${id}: ${formatMoney(cents)} for ${category}`;
}

async function listExpenses(filePath: string): Promise<string> {
    const expenses = await loadExpenses(filePath);
    if (expenses.length === 0) return "No expenses yet.";

    return expenses
        .map(({ id, cents, category, note }) => `#${id} ${formatMoney(cents)} ${category} ${note}`.trimEnd())
        .join("\n");
}

async function removeExpense(id: string, filePath: string): Promise<string> {
    const expenses = await loadExpenses(filePath);
    const remaining = expenses.filter((expense) => String(expense.id) !== id);

    if (remaining.length === expenses.length) {
        throw new InputError(`There is no expense #${id}.`);
    }

    await saveExpenses(filePath, remaining);
    return `Removed #${id}`;
}

export async function runCommand(args: readonly string[], filePath: string): Promise<string> {
    const [command, ...rest] = args;

    switch (command) {
        case "add":
            return addExpense(rest, filePath);
        case "list":
            return listExpenses(filePath);
        case "report":
            return formatReport(await loadExpenses(filePath));
        case "remove":
            return removeExpense(rest[0] ?? "", filePath);
        default:
            return usage;
    }
}
