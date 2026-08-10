import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as typeof globalThis & {
  __bestonePrismaClient?: PrismaClient;
};

export const prisma = globalForPrisma.__bestonePrismaClient ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__bestonePrismaClient = prisma;
}
