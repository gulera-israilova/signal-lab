import { Injectable, LoggerService } from '@nestjs/common';
import * as winston from 'winston';
import LokiTransport from 'winston-loki';

@Injectable()
export class AppLogger implements LoggerService {
  private readonly logger: winston.Logger;

  constructor() {
    const transports: winston.transport[] = [
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.timestamp(),
          winston.format.colorize(),
          winston.format.printf(({ timestamp, level, message, context }) => {
            return `${timestamp} [${context || 'App'}] ${level}: ${message}`;
          }),
        ),
      }),
    ];

    if (process.env.LOKI_URL) {
      transports.push(
        new (LokiTransport as any)({
          host: process.env.LOKI_URL,
          labels: { app: 'signal-lab' },
          dynamicLabels: ['scenario', 'level'],
          batching: false,
          onConnectionError: (err: Error) => console.error('Loki connection error:', err),
        }),
      );
    }

    this.logger = winston.createLogger({ transports });
  }

  log(message: string, context?: string, scenario?: string) {
    this.logger.info(message, { context, ...(scenario && { scenario }) });
  }

  error(message: string, trace?: string, context?: string, scenario?: string) {
    this.logger.error(message, { trace, context, ...(scenario && { scenario }) });
  }

  warn(message: string, context?: string, scenario?: string) {
    this.logger.warn(message, { context, ...(scenario && { scenario }) });
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, { context });
  }
}
