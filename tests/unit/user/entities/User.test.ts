import { describe, it, expect } from 'vitest';
import { User } from '../../../../src/modules/user/entities/User';

describe('User Entity', () => {
  it('should create a user with valid props', () => {
    const props = {
      id: '123',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashed_password',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const user = new User(props);

    expect(user.id).toBe(props.id);
    expect(user.name).toBe(props.name);
    expect(user.email).toBe(props.email);
    expect(user.password).toBe(props.password);
    expect(user.createdAt).toBe(props.createdAt);
    expect(user.updatedAt).toBe(props.updatedAt);
  });

  it('should toJSON exclude password', () => {
    const props = {
      id: '123',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashed_password',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const user = new User(props);
    const json = user.toJSON();

    expect(json).not.toHaveProperty('password');
    expect(json.id).toBe(props.id);
    expect(json.name).toBe(props.name);
    expect(json.email).toBe(props.email);
  });
});
