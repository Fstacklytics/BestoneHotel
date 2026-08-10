export type AdminRole =
  | 'super_admin'
  | 'property_manager'
  | 'reservations_agent'
  | 'content_editor';

export interface AdminProfile {
  id: string;
  supabaseUserId: string;
  email: string;
  displayName: string;
  role: AdminRole;
  isActive: boolean;
  assignedPropertyIds: string[];
}

export type AdminAction =
  | 'inquiry:list'
  | 'inquiry:read'
  | 'inquiry:update-status'
  | 'inquiry:add-note'
  | 'inquiry:assign'
  | 'inquiry:export'
  | 'inquiry:export-pii'
  | 'admin-user:manage'
  | 'audit:read';
