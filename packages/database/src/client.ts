import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as typeof globalThis & {
  __bestonePrismaClient?: PrismaClient;
};

let rawPrisma: PrismaClient | undefined;

function getPrismaInstance(): PrismaClient {
  if (globalForPrisma.__bestonePrismaClient) {
    return globalForPrisma.__bestonePrismaClient;
  }
  if (!rawPrisma) {
    rawPrisma = new PrismaClient();
    if (process.env.NODE_ENV !== 'production') {
      globalForPrisma.__bestonePrismaClient = rawPrisma;
    }
  }
  return rawPrisma;
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target: PrismaClient, prop: string | symbol, receiver: unknown) {
    const instance = getPrismaInstance();
    const value: unknown = Reflect.get(instance, prop, receiver);
    if (typeof value === 'function') {
      return (value as (...args: unknown[]) => unknown).bind(instance);
    }
    return value;
  },
});
