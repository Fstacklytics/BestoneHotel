import type { AdminProfile } from '@bestone/types';
import { prisma } from '@bestone/database';

export async function getAdminProfileBySupabaseUserId(
  supabaseUserId: string,
): Promise<AdminProfile | null> {
  const profile = await prisma.adminUserProfile.findUnique({
    where: { supabaseUserId },
    include: { propertyAccess: true },
  });

  if (!profile) {
    return null;
  }

  return {
    id: profile.id,
    supabaseUserId: profile.supabaseUserId,
    email: profile.email,
    displayName: profile.displayName,
    role: profile.role,
    isActive: profile.isActive,
    assignedPropertyIds: profile.propertyAccess.map((access) => access.propertyId),
  };
}
