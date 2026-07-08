import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AuthenticateUser } from '../../../../src/modules/user/use-cases/AuthenticateUser';
import { UserRepository } from '../../../../src/modules/user/repositories/UserRepository';
import { PasswordService } from '../../../../src/shared/auth/password';
import { JwtService } from '../../../../src/shared/auth/jwt';
import { UnauthorizedError, ValidationError } from '../../../../src/shared/errors/AppError';
import { User } from '../../../../src/modules/user/entities/User';

describe('AuthenticateUser Use Case', () => {
  let authenticateUser: AuthenticateUser;
  let userRepository: UserRepository;
  let mockUser: User;

  beforeEach(() => {
    userRepository = {
      findByEmail: vi.fn()
    } as any;

    authenticateUser = new AuthenticateUser(userRepository);

    mockUser = new User({
      id: '123',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashed_password',
      createdAt: new Date(),
      updatedAt: new Date()
    });
  });

  it('should authenticate user successfully', async () => {
    vi.spyOn(userRepository, 'findByEmail').mockResolvedValue(mockUser);
    vi.spyOn(PasswordService, 'compare').mockResolvedValue(true);
    vi.spyOn(JwtService, 'generate').mockReturnValue('mock_token');

    const result = await authenticateUser.execute({
      email: 'john@example.com',
      password: 'password123'
    });

    expect(result.token).toBe('mock_token');
    expect(result.user.id).toBe('123');
    expect(result.user.name).toBe('John Doe');
    expect(result.user.email).toBe('john@example.com');
  });

  it('should throw error if email is empty', async () => {
    await expect(authenticateUser.execute({
      email: '',
      password: 'password123'
    })).rejects.toThrow(ValidationError);
  });

  it('should throw error if email is invalid', async () => {
    await expect(authenticateUser.execute({
      email: 'invalid-email',
      password: 'password123'
    })).rejects.toThrow(ValidationError);
  });

  it('should throw error if password is empty', async () => {
    await expect(authenticateUser.execute({
      email: 'john@example.com',
      password: ''
    })).rejects.toThrow(ValidationError);
  });

  it('should throw error if user not found', async () => {
    vi.spyOn(userRepository, 'findByEmail').mockResolvedValue(null);

    await expect(authenticateUser.execute({
      email: 'john@example.com',
      password: 'password123'
    })).rejects.toThrow(UnauthorizedError);
  });

  it('should throw error if password is invalid', async () => {
    vi.spyOn(userRepository, 'findByEmail').mockResolvedValue(mockUser);
    vi.spyOn(PasswordService, 'compare').mockResolvedValue(false);

    await expect(authenticateUser.execute({
      email: 'john@example.com',
      password: 'wrong_password'
    })).rejects.toThrow(UnauthorizedError);
  });

  it('should generate JWT token on successful authentication', async () => {
    vi.spyOn(userRepository, 'findByEmail').mockResolvedValue(mockUser);
    vi.spyOn(PasswordService, 'compare').mockResolvedValue(true);
    const generateSpy = vi.spyOn(JwtService, 'generate').mockReturnValue('mock_token');

    await authenticateUser.execute({
      email: 'john@example.com',
      password: 'password123'
    });

    expect(generateSpy).toHaveBeenCalledWith({
      userId: '123',
      email: 'john@example.com'
    });
  });
});
