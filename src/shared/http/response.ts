import { Response } from 'express';

export interface SuccessResponse<T = any> {
  success: true;
  data: T;
}

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export class HttpResponse {
  static success<T>(res: Response, data: T, statusCode: number = 200): Response {
    const response: SuccessResponse<T> = {
      success: true,
      data
    };
    return res.status(statusCode).json(response);
  }

  static error(res: Response, code: string, message: string, statusCode: number = 400): Response {
    const response: ErrorResponse = {
      success: false,
      error: {
        code,
        message
      }
    };
    return res.status(statusCode).json(response);
  }

  static created<T>(res: Response, data: T): Response {
    return this.success(res, data, 201);
  }

  static noContent(res: Response): Response {
    return res.status(204).send();
  }
}
