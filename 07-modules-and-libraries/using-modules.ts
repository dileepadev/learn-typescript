// 07-modules-and-libraries/using-modules.ts

// 1. A default import has no braces, and you choose the name
import Logger from "./lib/logger";

// 2. Named imports use braces and the exported names
import { circleArea, distance } from "./lib/geometry";

// 3. 'as' renames an import
import { PI as roughPi } from "./lib/geometry";

// 4. A namespace import collects every export in one object
import * as geometry from "./lib/geometry";

// 5. A type-only import is removed from the compiled JavaScript
import type { Point } from "./lib/geometry";

// 6. Node.js has built-in modules. The 'node:' prefix makes them easy to spot.
import path from "node:path";

const logger = new Logger("modules");
const start: Point = { x: 0, y: 0 };
const end: Point = { x: 3, y: 4 };

logger.log(`distance: ${distance(start, end)}`);
logger.log(`circle area: ${circleArea(2)}`);
logger.log(`rough pi: ${roughPi}, exact pi: ${Math.PI}`);
logger.log(`exports: ${Object.keys(geometry).sort().join(", ")}`);
logger.log(`extension: ${path.extname("photo.png")}`);

// 7. A dynamic import loads a module only when it is needed
async function main(): Promise<void> {
    const { distance: lazyDistance } = await import("./lib/geometry");
    logger.log(`dynamic import: ${lazyDistance(start, { x: 6, y: 8 })}`);
}

main();
