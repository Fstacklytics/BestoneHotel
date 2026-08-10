'use client';

import type { AdminProfile } from '@bestone/types';
import { useMemo } from 'react';

export function useMockAuth(role: AdminProfile['role'] = 'super_admin') {
  return useMemo(
    () => ({
      isAuthenticated: true,
      isMfaSatisfied: true,
      role,
      user: {
        id: `mock-${role}`,
        displayName: role === 'super_admin' ? 'Amara Njoroge' : 'Bestone Team Member',
        role,
      },
    }),
    [role],
  );
}
