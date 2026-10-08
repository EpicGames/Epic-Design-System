type ConsoleKey = "error" | "log" | "warn" | "debug";

type LogType = typeof console.log;

export class DevConsole {
  private componentName?: string;

  constructor(componentName?: string) {
    this.componentName = componentName;
  }

  public setName(newName: string) {
    this.componentName = newName;
  }

  private createLogger(key: ConsoleKey): LogType {
    return (...args) => {
      if (process.env.NODE_ENV === "production") return;
      console[key](`${this.componentName}:`, args);
    };
  }

  error: LogType = this.createLogger("error");
  log: LogType = this.createLogger("log");
  warn: LogType = this.createLogger("warn");
  debug: LogType = this.createLogger("debug");
}
