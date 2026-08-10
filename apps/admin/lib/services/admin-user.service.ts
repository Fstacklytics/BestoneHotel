import type { AdminProfile } from '@bestone/types';
import { canPerformAdminAction } from '@bestone/security';
import { mockAdminProfiles } from '../mocks/admin-data';
import { MockServiceError, simulateLatency } from './simulated-latency';

export async function listMockAdminUsers(requestingProfile: AdminProfile): Promise<AdminProfile[]> {
  await simulateLatency();

  if (!canPerformAdminAction(requestingProfile, 'admin-user:manage')) {
    throw new MockServiceError('Current admin profile is not authorized to manage admin users.');
  }

  return mockAdminProfiles;
}
