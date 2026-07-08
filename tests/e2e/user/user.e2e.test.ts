import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { App } from '../../../src/app';
import { db } from '../../../src/shared/database/client';

describe('User E2E Tests', () => {
  let app: App;

  beforeAll(async () => {
    app = new App();
  });

  afterAll(async () => {
    await db.$disconnect();
  });

  describe('POST /api/v1/users', () => {
    it('should create a user successfully', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users')
        .send({
          name: 'John Doe',
          email: `john-${Date.now()}@example.com`,
          password: 'password123'
        })
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe('John Doe');
      expect(response.body.data.email).toContain('@example.com');
      expect(response.body.data).not.toHaveProperty('password');
    });

    it('should return error if name is missing', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users')
        .send({
          email: 'john@example.com',
          password: 'password123'
        })
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('NAME_REQUIRED');
    });

    it('should return error if email is missing', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users')
        .send({
          name: 'John Doe',
          password: 'password123'
        })
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('EMAIL_REQUIRED');
    });

    it('should return error if email is invalid', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users')
        .send({
          name: 'John Doe',
          email: 'invalid-email',
          password: 'password123'
        })
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_EMAIL');
    });

    it('should return error if password is too short', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users')
        .send({
          name: 'John Doe',
          email: 'john@example.com',
          password: '12345'
        })
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('PASSWORD_TOO_SHORT');
    });

    it('should return error if email already exists', async () => {
      const email = `duplicate-${Date.now()}@example.com`;

      await request(app.getApp())
        .post('/api/v1/users')
        .send({
          name: 'John Doe',
          email,
          password: 'password123'
        })
        .expect(201);

      const response = await request(app.getApp())
        .post('/api/v1/users')
        .send({
          name: 'Jane Doe',
          email,
          password: 'password456'
        })
        .expect(409);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('EMAIL_ALREADY_EXISTS');
    });
  });

  describe('POST /api/v1/users/login', () => {
    let userEmail: string;
    let userPassword: string;

    beforeAll(async () => {
      userEmail = `login-${Date.now()}@example.com`;
      userPassword = 'password123';

      await request(app.getApp())
        .post('/api/v1/users')
        .send({
          name: 'Login User',
          email: userEmail,
          password: userPassword
        });
    });

    it('should authenticate user successfully', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users/login')
        .send({
          email: userEmail,
          password: userPassword
        })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data).toHaveProperty('user');
      expect(response.body.data.user.email).toBe(userEmail);
      expect(response.body.data.user).not.toHaveProperty('password');
    });

    it('should return error if email is missing', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users/login')
        .send({
          password: 'password123'
        })
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('EMAIL_REQUIRED');
    });

    it('should return error if email is invalid', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users/login')
        .send({
          email: 'invalid-email',
          password: 'password123'
        })
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_EMAIL');
    });

    it('should return error if password is missing', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users/login')
        .send({
          email: userEmail
        })
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('PASSWORD_REQUIRED');
    });

    it('should return error if user not found', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'password123'
        })
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    });

    it('should return error if password is invalid', async () => {
      const response = await request(app.getApp())
        .post('/api/v1/users/login')
        .send({
          email: userEmail,
          password: 'wrongpassword'
        })
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    });
  });
});
