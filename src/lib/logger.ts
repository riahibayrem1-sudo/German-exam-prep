import fs from 'fs';
import path from 'path';

enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
}

const LOG_FILE_PATH = path.join(process.cwd(), 'logs', 'app.log');

// Ensure log directory exists
if (process.env.NODE_ENV === 'production' && !fs.existsSync(path.dirname(LOG_FILE_PATH))) {
  fs.mkdirSync(path.dirname(LOG_FILE_PATH), { recursive: true });
}

function formatMessage(level: LogLevel, message: string, context?: any): string {
  const timestamp = new Date().toISOString();
  const contextString = context ? ` ${JSON.stringify(context)}` : '';
  return `[${timestamp}] [${level}] ${message}${contextString}`;
}

function log(level: LogLevel, message: string, context?: any) {
  const formattedMessage = formatMessage(level, message, context);
  console.log(formattedMessage);

  if (process.env.NODE_ENV === 'production') {
    fs.appendFileSync(LOG_FILE_PATH, formattedMessage + '\n');
  }
}

export const logger = {
  info: (message: string, context?: any) => log(LogLevel.INFO, message, context),
  warn: (message: string, context?: any) => log(LogLevel.WARN, message, context),
  error: (message: string, context?: any) => log(LogLevel.ERROR, message, context),
  debug: (message: string, context?: any) => log(LogLevel.DEBUG, message, context),
};


