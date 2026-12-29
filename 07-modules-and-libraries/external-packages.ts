// 07-modules-and-libraries/external-packages.ts

// 1. Packages come from npm and are listed in package.json
//      npm install zod                      needed when the program runs
//      npm install --save-dev typescript    needed only during development
//
// 2. TypeScript needs types for a package. Many packages, such as zod, include
//    them. For others, install them separately, e.g. @types/node.
import { z } from "zod";

// 3. Why zod is useful
// Types disappear when TypeScript is compiled, so they cannot check data that
// arrives while the program runs. A zod schema can.
const userSchema = z.object({
    name: z.string().min(1),
    age: z.number().int().nonnegative(),
    email: z.email().optional(),
});

// 4. The type is created from the schema, so the two always match
type User = z.infer<typeof userSchema>; // { name: string; age: number; email?: string }

// 5. parse returns typed data, or throws an error
const user: User = userSchema.parse(JSON.parse('{"name": "Sara", "age": 34}'));
console.log("parsed:", user.name, user.age);

// 6. safeParse returns a result object instead of throwing
const result = userSchema.safeParse({ name: "", age: "34" });

if (!result.success) {
    for (const issue of result.error.issues) {
        console.log(`invalid ${issue.path.join(".")}: ${issue.message}`);
    }
}
