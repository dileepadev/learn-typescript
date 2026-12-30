// 07-modules-and-libraries/lib/logger.ts
//
// A module with a default export. ../using-modules.ts imports it.

export default class Logger {
    constructor(private prefix: string) {}

    log(message: string): void {
        console.log(`[${this.prefix}] ${message}`);
    }
}
