import type { LogLevel, LogEntry, LoggerConfig } from '@/types/logger'

const DEFAULT_CONFIG: LoggerConfig = {
  level: import.meta.env.PROD ? 'warn' : 'debug',
  enableConsole: true,
  enableRemote: false,
  remoteEndpoint: '',
  maxEntries: 1000,
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
  fatal: 4,
}

class Logger {
  private config: LoggerConfig
  private entries: LogEntry[] = []

  constructor(config: Partial<LoggerConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config }
  }

  private shouldLog(level: LogLevel): boolean {
    return LOG_LEVELS[level] >= LOG_LEVELS[this.config.level]
  }

  private createEntry(level: LogLevel, message: string, meta?: Record<string, unknown>): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      meta,
      context: this.getContext(),
    }
  }

  private getContext(): Record<string, unknown> {
    return {
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'server',
      url: typeof window !== 'undefined' ? window.location.href : 'server',
      timestamp: Date.now(),
    }
  }

  private log(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
    if (!this.shouldLog(level)) return

    const entry = this.createEntry(level, message, meta)
    this.entries.push(entry)

    if (this.entries.length > this.config.maxEntries) {
      this.entries.shift()
    }

    if (this.config.enableConsole) {
      this.consoleLog(entry)
    }

    if (this.config.enableRemote && this.config.remoteEndpoint) {
      this.remoteLog(entry)
    }
  }

  private consoleLog(entry: LogEntry): void {
    const style = this.getConsoleStyle(entry.level)
    const prefix = `[${entry.timestamp}] [${entry.level.toUpperCase()}]`

    switch (entry.level) {
      case 'debug':
        console.debug(`${prefix} ${entry.message}`, entry.meta || '', style)
        break
      case 'info':
        console.info(`${prefix} ${entry.message}`, entry.meta || '', style)
        break
      case 'warn':
        console.warn(`${prefix} ${entry.message}`, entry.meta || '', style)
        break
      case 'error':
        console.error(`${prefix} ${entry.message}`, entry.meta || '', style)
        break
      case 'fatal':
        console.error(`${prefix} ${entry.message}`, entry.meta || '', style)
        break
    }
  }

  private getConsoleStyle(level: LogLevel): string {
    const styles: Record<LogLevel, string> = {
      debug: 'color: #6b7280',
      info: 'color: #3b82f6',
      warn: 'color: #f59e0b',
      error: 'color: #ef4444; font-weight: bold',
      fatal: 'color: #ffffff; background-color: #ef4444; font-weight: bold; padding: 2px 4px; border-radius: 2px',
    }
    return styles[level]
  }

  private async remoteLog(entry: LogEntry): Promise<void> {
    try {
      await fetch(this.config.remoteEndpoint!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
        keepalive: true,
      })
    } catch {
      // Silently fail remote logging to avoid infinite loops
    }
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    this.log('debug', message, meta)
  }

  info(message: string, meta?: Record<string, unknown>): void {
    this.log('info', message, meta)
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    this.log('warn', message, meta)
  }

  error(message: string, meta?: Record<string, unknown>): void {
    this.log('error', message, meta)
  }

  fatal(message: string, meta?: Record<string, unknown>): void {
    this.log('fatal', message, meta)
  }

  getEntries(): LogEntry[] {
    return [...this.entries]
  }

  clear(): void {
    this.entries = []
  }

  setLevel(level: LogLevel): void {
    this.config.level = level
  }

  setConfig(config: Partial<LoggerConfig>): void {
    this.config = { ...this.config, ...config }
  }
}

export const logger = new Logger()

export function createLogger(config: Partial<LoggerConfig>): Logger {
  return new Logger(config)
}

export default logger