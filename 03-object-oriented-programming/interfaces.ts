// 03-object-oriented-programming/interfaces.ts

// 1. An interface describes the shape of an object
interface User {
    readonly id: number;
    name: string;
    email?: string; // optional
}

const user: User = { id: 1, name: "Nimal" };
console.log("user:", user, "email:", user.email ?? "none");

// 2. Interfaces can extend other interfaces
interface Admin extends User {
    permissions: string[];
}

const admin: Admin = { id: 2, name: "Sara", permissions: ["read", "write"] };
console.log("admin:", admin);

// 3. A class can implement one or more interfaces
interface Printable {
    print(): string;
}

interface Archivable {
    archived: boolean;
    archive(): void;
}

class Invoice implements Printable, Archivable {
    archived = false;

    constructor(private total: number) {}

    print(): string {
        return `Invoice total: ${this.total}`;
    }

    archive(): void {
        this.archived = true;
    }
}

const invoice = new Invoice(250);
invoice.archive();
console.log(invoice.print(), "archived:", invoice.archived);

// 4. Structural typing
// An object fits an interface when it has the right members. It does not have
// to mention the interface.
const poster = {
    title: "TypeScript",
    print: () => "Poster: TypeScript",
};

function show(item: Printable): void {
    console.log(item.print());
}

show(invoice);
show(poster);

// 5. Interfaces can describe functions and dictionaries
interface Formatter {
    (value: number): string;
}

interface Prices {
    [product: string]: number;
}

const asMoney: Formatter = (value) => `$${value.toFixed(2)}`;
const prices: Prices = { pen: 1.2, book: 12 };
console.log("book:", asMoney(prices.book));

// 6. Interface or type alias?
// Both describe objects. Only a type alias can name a union, a tuple or a
// primitive. Only an interface can be declared twice and merged.
type Id = number | string;
const id: Id = "a-1";
console.log("id:", id);
