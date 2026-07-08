import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CreateUser } from '../../../../src/modules/user/use-cases/CreateUser';
import { UserRepository } from '../../../../src/modules/user/repositories/UserRepository';
import { PasswordService } from '../../../../src/shared/auth/password';
import { ConflictError, ValidationError } from '../../../../src/shared/errors/AppError';
import { User } from '../../../../src/modules/user/entities/User';

describe('CreateUser Use Case', () => {
  let createUser: CreateUser;
  let userRepository: UserRepository;
  let mockUser: User;

  beforeEach(() => {
    userRepository = {
      create: vi.fn(),
      findByEmail: vi.fn()
    } as any;

    createUser = new CreateUser(userRepository);

    mockUser = new User({
      id: '123',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashed_password',
      createdAt: new Date(),
      updatedAt: new Date()
    });
  });

  it('should create a user successfully', async () => {
    vi.spyOn(userRepository, 'findByEmail').mockResolvedValue(null);
    vi.spyOn(userRepository, 'create').mockResolvedValue(mockUser);
    vi.spyOn(PasswordService, 'hash').mockResolvedValue('hashed_password');

    const result = await createUser.execute({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    });

    expect(result.id).toBe('123');
    expect(result.name).toBe('John Doe');
    expect(result.email).toBe('john@example.com');
    expect(result).not.toHaveProperty('password');
  });

  it('should throw error if name is empty', async () => {
    await expect(createUser.execute({
      name: '',
      email: 'john@example.com',
      password: 'password123'
    })).rejects.toThrow(ValidationError);
  });

  it('should throw error if email is empty', async () => {
    await expect(createUser.execute({
      name: 'John Doe',
      email: '',
      password: 'password123'
    })).rejects.toThrow(ValidationError);
  });

  it('should throw error if email is invalid', async () => {
    await expect(createUser.execute({
      name: 'John Doe',
      email: 'invalid-email',
      password: 'password123'
    })).rejects.toThrow(ValidationError);
  });

  it('should throw error if password is too short', async () => {
    await expect(createUser.execute({
      name: 'John Doe',
      email: 'john@example.com',
      password: '12345'
    })).rejects.toThrow(ValidationError);
  });

  it('should throw error if email already exists', async () => {
    vi.spyOn(userRepository, 'findByEmail').mockResolvedValue(mockUser);

    await expect(createUser.execute({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    })).rejects.toThrow(ConflictError);
  });

  it('should hash password before creating user', async () => {
    vi.spyOn(userRepository, 'findByEmail').mockResolvedValue(null);
    vi.spyOn(userRepository, 'create').mockResolvedValue(mockUser);
    const hashSpy = vi.spyOn(PasswordService, 'hash').mockResolvedValue('hashed_password');

    await createUser.execute({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    });

    expect(hashSpy).toHaveBeenCalledWith('password123');
  });
});
