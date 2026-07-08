import { UserRepository } from '../repositories/UserRepository';
import { PasswordService } from '../../../shared/auth/password';
import { ConflictError, ValidationError } from '../../../shared/errors/AppError';
import { logger } from '../../../shared/logger';

export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
}

export class CreateUser {
  constructor(private userRepository: UserRepository) {}

  async execute(input: CreateUserDTO): Promise<{ id: string; name: string; email: string }> {
    this.validateInput(input);

    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      logger.warn(`Attempt to create user with existing email: ${input.email}`);
      throw new ConflictError('Email already in use', 'EMAIL_ALREADY_EXISTS');
    }

    const hashedPassword = await PasswordService.hash(input.password);

    const user = await this.userRepository.create({
      name: input.name,
      email: input.email,
      password: hashedPassword
    });

    logger.info(`User created successfully: ${user.id}`);

    return user.toJSON();
  }

  private validateInput(input: CreateUserDTO): void {
    if (!input.name || input.name.trim().length === 0) {
      throw new ValidationError('Name is required', 'NAME_REQUIRED');
    }

    if (!input.email || input.email.trim().length === 0) {
      throw new ValidationError('Email is required', 'EMAIL_REQUIRED');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.email)) {
      throw new ValidationError('Invalid email format', 'INVALID_EMAIL');
    }

    if (!input.password || input.password.length < 6) {
      throw new ValidationError('Password must be at least 6 characters', 'PASSWORD_TOO_SHORT');
    }
  }
}
