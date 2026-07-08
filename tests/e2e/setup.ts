import { beforeAll, afterAll } from 'vitest';
import { db } from '../../src/shared/database/client';

beforeAll(async () => {
  // Setup for E2E tests will be added here
});

afterAll(async () => {
  await db.$disconnect();
});
