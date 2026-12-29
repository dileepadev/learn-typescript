// 04-type-system/utility-types.ts

interface User {
    id: number;
    name: string;
    email: string;
    nickname?: string;
}

const user: User = { id: 1, name: "Nimal", email: "nimal@example.com" };

// 1. Partial<T> makes every property optional
function updateUser(current: User, changes: Partial<User>): User {
    return { ...current, ...changes };
}

console.log("updated:", updateUser(user, { name: "Nimal P." }));

// 2. Required<T> makes every property required
const complete: Required<User> = { ...user, nickname: "Nim" };
console.log("nickname:", complete.nickname);

// 3. Readonly<T> stops properties from being reassigned
const frozen: Readonly<User> = user;
// frozen.name = "Other"; // Error: Cannot assign to 'name' because it is a read-only property.
console.log("frozen:", frozen.name);

// 4. Pick<T, Keys> keeps some properties, Omit<T, Keys> removes some
type UserPreview = Pick<User, "id" | "name">;
type NewUser = Omit<User, "id">;

const preview: UserPreview = { id: 1, name: "Nimal" };
const newUser: NewUser = { name: "Sara", email: "sara@example.com" };
console.log("preview:", preview, "new user:", newUser);

// 5. Record<Keys, Value> describes an object used as a dictionary
type Role = "admin" | "editor" | "viewer";

const canEdit: Record<Role, boolean> = {
    admin: true,
    editor: true,
    viewer: false, // leaving out a role is a compile error
};
console.log("viewer can edit:", canEdit.viewer);

// 6. Exclude and Extract filter a union, NonNullable removes null and undefined
type StaffRole = Exclude<Role, "viewer">; // "admin" | "editor"
type ViewerRole = Extract<Role, "viewer" | "guest">; // "viewer"
type Name = NonNullable<string | null | undefined>; // string

const staff: StaffRole = "editor";
const viewer: ViewerRole = "viewer";
const staffName: Name = "Ravi";
console.log("roles:", staff, viewer, staffName);

// 7. ReturnType and Parameters read types from a function
function createSession(userId: number, days: number) {
    return { userId, expiresInDays: days };
}

type Session = ReturnType<typeof createSession>; // { userId: number; expiresInDays: number }
const sessionArgs: Parameters<typeof createSession> = [1, 30]; // [userId: number, days: number]
const session: Session = createSession(...sessionArgs);
console.log("session:", session);

// 8. Awaited unwraps a promise
type Loaded = Awaited<Promise<string>>; // string
const loaded: Loaded = "done";
console.log("loaded:", loaded);

// 9. Utility types are built from mapped types, and you can write your own
type Nullable<T> = { [Key in keyof T]: T[Key] | null };

const draft: Nullable<UserPreview> = { id: null, name: "Draft" };
console.log("draft:", draft);

// 10. 'satisfies' checks a value against a type but keeps the exact type
const theme = {
    primary: "#3178c6",
    spacing: [4, 8, 16],
} satisfies Record<string, string | number[]>;

// 'primary' is still known to be a string, so string methods work.
console.log("theme:", theme.primary.toUpperCase(), theme.spacing.length);
