import type { AdminAction, AdminProfile } from '@bestone/types';

const superAdminActions: ReadonlySet<AdminAction> = new Set([
  'inquiry:list',
  'inquiry:read',
  'inquiry:update-status',
  'inquiry:add-note',
  'inquiry:assign',
  'inquiry:export',
  'inquiry:export-pii',
  'admin-user:manage',
  'audit:read',
]);

const propertyOperationsActions: ReadonlySet<AdminAction> = new Set([
  'inquiry:list',
  'inquiry:read',
  'inquiry:update-status',
  'inquiry:add-note',
  'inquiry:assign',
  'inquiry:export',
]);

const contentEditorActions: ReadonlySet<AdminAction> = new Set([]);

export function canPerformAdminAction(profile: AdminProfile, action: AdminAction): boolean {
  if (!profile.isActive) {
    return false;
  }

  if (profile.role === 'super_admin') {
    return superAdminActions.has(action);
  }

  if (profile.role === 'property_manager' || profile.role === 'reservations_agent') {
    return propertyOperationsActions.has(action);
  }

  if (profile.role === 'content_editor') {
    return contentEditorActions.has(action);
  }

  return false;
}

export function hasPropertyAccess(profile: AdminProfile, propertyId: string): boolean {
  if (!profile.isActive) {
    return false;
  }

  if (profile.role === 'super_admin') {
    return true;
  }

  return profile.assignedPropertyIds.includes(propertyId);
}
