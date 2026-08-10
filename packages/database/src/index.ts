export * from './client';
export * from './encrypted-json';
export * from './repositories';

export interface DatabasePackageBoundary {
  readonly purpose: 'operational-data-access';
  readonly phase: 'database-schema';
}

export const databasePackageBoundary: DatabasePackageBoundary = {
  purpose: 'operational-data-access',
  phase: 'database-schema',
};
