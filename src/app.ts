import express, { Express } from 'express';
import { config } from './config';
import { logger } from './shared/logger';

export class App {
  private app: Express;

  constructor() {
    this.app = express();
    this.configureMiddleware();
    this.configureRoutes();
    this.configureErrorHandling();
  }

  private configureMiddleware(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    this.app.use((req, _res, next) => {
      logger.info(`${req.method} ${req.path}`);
      next();
    });
  }

  private configureRoutes(): void {
    this.app.get('/health', (_req, res) => {
      res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        environment: config.nodeEnv
      });
    });

    this.app.get('/', (_req, res) => {
      res.json({
        name: 'CashPilot',
        version: '1.0.0',
        status: 'running'
      });
    });
  }

  private configureErrorHandling(): void {
    this.app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
      logger.error('Unhandled error', err);

      res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: config.nodeEnv === 'development' ? err.message : 'Internal server error'
        }
      });
    });
  }

  public getApp(): Express {
    return this.app;
  }
}
