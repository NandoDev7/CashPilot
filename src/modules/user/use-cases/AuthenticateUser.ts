import { UserRepository } from '../repositories/UserRepository';
import { PasswordService } from '../../../shared/auth/password';
import { JwtService, TokenPayload } from '../../../shared/auth/jwt';
import { UnauthorizedError, ValidationError } from '../../../shared/errors/AppError';
import { logger } from '../../../shared/logger';

export interface AuthenticateUserDTO {
  email: string;
  password: string;
}

export interface AuthenticationResult {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export class AuthenticateUser {
  constructor(private userRepository: UserRepository) {}

  async execute(input: AuthenticateUserDTO): Promise<AuthenticationResult> {
    this.validateInput(input);

    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      logger.warn(`Authentication failed: user not found for email ${input.email}`);
      throw new UnauthorizedError('Invalid credentials');
    }

    const isPasswordValid = await PasswordService.compare(input.password, user.password);
    if (!isPasswordValid) {
      logger.warn(`Authentication failed: invalid password for email ${input.email}`);
      throw new UnauthorizedError('Invalid credentials');
    }

    const payload: TokenPayload = {
      userId: user.id,
      email: user.email
    };

    const token = JwtService.generate(payload);

    logger.info(`User authenticated successfully: ${user.id}`);

    return {
      token,
      user: user.toJSON()
    };
  }

  private validateInput(input: AuthenticateUserDTO): void {
    if (!input.email || input.email.trim().length === 0) {
      throw new ValidationError('Email is required', 'EMAIL_REQUIRED');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.email)) {
      throw new ValidationError('Invalid email format', 'INVALID_EMAIL');
    }

    if (!input.password || input.password.length === 0) {
      throw new ValidationError('Password is required', 'PASSWORD_REQUIRED');
    }
  }
}
