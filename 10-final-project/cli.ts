// 10-final-project/cli.ts
//
// The program itself. Try it from the root of the repository:
//   npx ts-node 10-final-project/cli.ts add 4.50 food Lunch
//   npx ts-node 10-final-project/cli.ts report

import { InputError } from "./lib/expense";
import { runCommand } from "./solutions"; // change this to "./exercises" to run your own version

async function main(): Promise<void> {
    try {
        // The first two arguments are the paths of Node.js and of this file.
        console.log(await runCommand(process.argv.slice(2), "expenses.json"));
    } catch (error) {
        if (!(error instanceof InputError)) throw error;
        console.error(error.message);
        process.exitCode = 1;
    }
}

main();
