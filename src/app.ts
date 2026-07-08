import express, { Express } from 'express';
import { config } from './config';
import { logger } from './shared/logger';
import { db } from './shared/database/client';
import { UserRepository } from './modules/user/repositories/UserRepository';
import { CreateUser } from './modules/user/use-cases/CreateUser';
import { AuthenticateUser } from './modules/user/use-cases/AuthenticateUser';
import { UserController } from './modules/user/controllers/UserController';
import { AppError } from './shared/errors/AppError';
import { HttpResponse } from './shared/http/response';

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
    const userRepository = new UserRepository(db);
    const createUser = new CreateUser(userRepository);
    const authenticateUser = new AuthenticateUser(userRepository);
    const userController = new UserController(createUser, authenticateUser);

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

    this.app.post('/api/v1/users', (req, res) => userController.create(req, res));
    this.app.post('/api/v1/users/login', (req, res) => userController.authenticate(req, res));
  }

  private configureErrorHandling(): void {
    this.app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
      logger.error('Unhandled error', err);

      if (err instanceof AppError) {
        HttpResponse.error(res, err.code, err.message, err.statusCode);
      } else {
        HttpResponse.error(res, 'INTERNAL_ERROR', 'Internal server error', 500);
      }
    });
  }

  public getApp(): Express {
    return this.app;
  }
}
