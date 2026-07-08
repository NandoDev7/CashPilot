import prisma from './prisma';

// Singleton pattern to avoid multiple instances in development
const globalForPrisma = global as unknown as { prisma: typeof prisma };

export const db = globalForPrisma.prisma || prisma;

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
