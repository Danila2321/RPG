export class LoggerService {
    private static logStorage: string[] = [];

    static log(entry: string): void {
        this.logStorage.push(entry);
        console.log(entry);
    }

    static getLogHistory(): string[] {
        return this.logStorage;
    }

    static resetLogs(): void {
        this.logStorage = [];
    }
}