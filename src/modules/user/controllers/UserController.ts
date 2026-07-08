import { Request, Response } from 'express';
import { CreateUser } from '../use-cases/CreateUser';
import { AuthenticateUser } from '../use-cases/AuthenticateUser';
import { HttpResponse } from '../../../shared/http/response';
import { AppError } from '../../../shared/errors/AppError';
import { logger } from '../../../shared/logger';

export class UserController {
  constructor(
    private createUser: CreateUser,
    private authenticateUser: AuthenticateUser
  ) {}

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, password } = req.body;

      const user = await this.createUser.execute({ name, email, password });

      HttpResponse.created(res, user);
    } catch (error) {
      this.handleError(error, res);
    }
  }

  async authenticate(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      const result = await this.authenticateUser.execute({ email, password });

      HttpResponse.success(res, result);
    } catch (error) {
      this.handleError(error, res);
    }
  }

  private handleError(error: unknown, res: Response): void {
    if (error instanceof AppError) {
      logger.error(`AppError in UserController: ${error.message}`, { code: error.code, statusCode: error.statusCode });
      HttpResponse.error(res, error.code, error.message, error.statusCode);
    } else {
      logger.error('Unexpected error in UserController', error);
      HttpResponse.error(res, 'INTERNAL_ERROR', 'Internal server error', 500);
    }
  }
}
