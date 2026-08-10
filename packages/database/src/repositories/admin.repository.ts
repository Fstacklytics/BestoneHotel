import type { AdminRole, PrismaClient } from '@prisma/client';

export interface CreateAdminProfileInput {
  supabaseUserId: string;
  email: string;
  displayName: string;
  role: AdminRole;
}

export class AdminRepository {
  constructor(private readonly db: PrismaClient) {}

  async findProfileBySupabaseUserId(supabaseUserId: string) {
    return this.db.adminUserProfile.findUnique({
      where: { supabaseUserId },
      include: { propertyAccess: true },
    });
  }

  async createAdminProfile(input: CreateAdminProfileInput) {
    return this.db.adminUserProfile.create({
      data: {
        supabaseUserId: input.supabaseUserId,
        email: input.email,
        displayName: input.displayName,
        role: input.role,
      },
    });
  }

  async assignPropertyAccess(adminUserId: string, propertyId: string) {
    return this.db.propertyAdminAccess.upsert({
      where: { adminUserId_propertyId: { adminUserId, propertyId } },
      update: {},
      create: { adminUserId, propertyId },
    });
  }
}
