// 05-file-handling/exercises.ts
//
// Replace each "throw" with your own code, then run: npm run practice -- 05

// 1. Return the number of lines in a text file that are not blank.
//    A line with only spaces is blank.
export async function countLines(filePath: string): Promise<number> {
    throw new Error("Not implemented yet");
}

// 2. Read a JSON file that holds an array of numbers, add the value to the end
//    of the array, and save the file. If the file does not exist, start with an
//    empty array.
export async function appendNumber(filePath: string, value: number): Promise<void> {
    throw new Error("Not implemented yet");
}

// 3. Return true when the file starts with the PNG signature, which is these
//    eight bytes: 0x89 0x50 0x4e 0x47 0x0d 0x0a 0x1a 0x0a
export async function isPng(filePath: string): Promise<boolean> {
    throw new Error("Not implemented yet");
}
