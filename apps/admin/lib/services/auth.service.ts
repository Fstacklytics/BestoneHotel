import type { AdminProfile } from '@bestone/types';
import { mockAdminProfiles } from '../mocks/admin-data';
import { MockServiceError, simulateLatency } from './simulated-latency';

export async function getMockAuthenticatedAdminProfile(
  role: AdminProfile['role'] = 'super_admin',
): Promise<AdminProfile> {
  await simulateLatency({ minMs: 150, maxMs: 300 });
  const profile = mockAdminProfiles.find(
    (candidate) => candidate.role === role && candidate.isActive,
  );

  if (!profile) {
    throw new MockServiceError(`No active mock admin profile found for role: ${role}`);
  }

  return profile;
}
