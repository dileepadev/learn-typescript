// 10-final-project/lib/expense.ts
//
// The types that every part of the expense tracker shares.

export const categories = ["food", "transport", "home", "fun", "other"] as const;
export type Category = (typeof categories)[number];

export interface Expense {
    id: number;
    cents: number; // a whole number, so adding amounts is always exact
    category: Category;
    note: string; // "" when there is no note
}

// Thrown when the user types something wrong. Any other error is a bug or a
// broken file.
export class InputError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "InputError";
    }
}

export const usage = `Commands:
  add <amount> <category> [note]
  list
  report
  remove <id>

Categories: ${categories.join(", ")}`;
