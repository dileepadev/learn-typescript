// scripts/practice.ts
//
// Checks your answers in exercises.ts, for every lesson or only one:
//   npm run practice
//   npm run practice -- 02

import path from "node:path";
import { run } from "node:test";
import { inspect } from "node:util";
import { findLessons } from "./lessons";

interface Result {
    name: string;
    status: "done" | "wrong" | "not started";
    message: string;
}

interface LessonReport {
    results: Result[];
    problem: string; // set when the exercises could not be checked at all
}

const secondsPerLesson = 15;

const symbols = { done: "✔", wrong: "✖", "not started": "○" };

function toResult(name: string, error: unknown): Result {
    // The unfinished exercises throw this message.
    if (inspect(error, { depth: 5 }).includes("Not implemented yet")) {
        return { name, status: "not started", message: "" };
    }

    // The test runner wraps the original error in 'cause'.
    const cause = error instanceof Error && error.cause ? error.cause : error;
    const message = cause instanceof Error ? cause.message : String(cause);
    return { name, status: "wrong", message };
}

function indent(text: string): string {
    return text
        .trimEnd()
        .split("\n")
        .filter((line) => line.trim() !== "")
        .slice(0, 12)
        .map((line) => `      ${line}`)
        .join("\n");
}

async function checkLesson(lesson: string): Promise<LessonReport> {
    const results: Result[] = [];
    let problem = "";
    const file = path.join(lesson, "exercises.test.js");
    // Without a time limit, an endless loop in an answer would never stop.
    const timeout = AbortSignal.timeout(secondsPerLesson * 1000);
    const events = run({ files: [file], signal: timeout });

    for await (const { type, data } of events) {
        if (type === "test:pass") results.push({ name: data.name, status: "done", message: "" });
        if (type === "test:fail") {
            const result = toResult(data.name, data.details.error);
            // A failure with the name of the file means that the whole file stopped.
            if (data.name.endsWith("exercises.test.js")) {
                problem = "The file stopped with an error. The message is above.";
            } else {
                results.push(result);
            }
        }
        // Show what you print with console.log while you work on an answer.
        if (type === "test:stdout" || type === "test:stderr") process.stdout.write(data.message);
    }

    if (timeout.aborted) {
        problem = `Stopped after ${secondsPerLesson} seconds. Look for a loop that never ends.`;
    }

    return { results, problem };
}

async function main(): Promise<void> {
    const lessons = findLessons(process.argv[2] ?? "");

    // The tests check solutions.ts unless PRACTICE is set.
    process.env.PRACTICE = "1";

    const checked = await Promise.all(lessons.map(checkLesson));
    let done = 0;
    let total = 0;
    let next = "";

    checked.forEach(({ results, problem }, index) => {
        const lesson = path.basename(lessons[index]);
        const lessonDone = results.filter((result) => result.status === "done").length;
        console.log(`\n${lesson}${problem ? "" : `  ${lessonDone}/${results.length}`}`);

        for (const { name, status, message } of results) {
            console.log(`  ${symbols[status]} ${name}${status === "not started" ? " (not started)" : ""}`);
            if (message) console.log(indent(message));
            if (status !== "done") next ||= `${name} in ${lesson}/exercises.ts`;
        }

        if (problem) {
            console.log(`  ✖ ${problem}`);
            next ||= `${lesson}/exercises.ts`;
        }

        done += lessonDone;
        total += results.length;
    });

    console.log(total > 0 ? `\n${done} of ${total} done.` : "");
    console.log(next ? `Next: ${next}` : "Well done, every exercise here is complete!");
}

main();
