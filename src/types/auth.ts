export type UserRole = 'admin' | 'manager' | 'viewer';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  photoURL?: string;
  createdAt: string;
  lastLogin: string;
}

export interface Permission {
  action: 'read' | 'write' | 'delete' | 'admin';
  resource: 'dashboard' | 'insights' | 'decisions' | 'team' | 'settings' | 'users' | 'people' | 'performance' | 'goals' | 'feedback' | 'meetings' | 'analytics' | 'reports' | 'integrations';
}

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  admin: [
    { action: 'admin', resource: 'dashboard' },
    { action: 'admin', resource: 'insights' },
    { action: 'admin', resource: 'decisions' },
    { action: 'admin', resource: 'team' },
    { action: 'admin', resource: 'settings' },
    { action: 'admin', resource: 'users' },
    { action: 'admin', resource: 'people' },
    { action: 'admin', resource: 'performance' },
    { action: 'admin', resource: 'goals' },
    { action: 'admin', resource: 'feedback' },
    { action: 'admin', resource: 'meetings' },
    { action: 'admin', resource: 'analytics' },
    { action: 'admin', resource: 'reports' },
    { action: 'admin', resource: 'integrations' },
  ],
  manager: [
    { action: 'read', resource: 'dashboard' },
    { action: 'write', resource: 'dashboard' },
    { action: 'read', resource: 'insights' },
    { action: 'write', resource: 'insights' },
    { action: 'read', resource: 'decisions' },
    { action: 'write', resource: 'decisions' },
    { action: 'read', resource: 'team' },
    { action: 'read', resource: 'settings' },
    { action: 'read', resource: 'people' },
    { action: 'read', resource: 'performance' },
    { action: 'read', resource: 'goals' },
    { action: 'read', resource: 'feedback' },
    { action: 'read', resource: 'meetings' },
    { action: 'read', resource: 'analytics' },
    { action: 'read', resource: 'reports' },
    { action: 'read', resource: 'integrations' },
  ],
  viewer: [
    { action: 'read', resource: 'dashboard' },
    { action: 'read', resource: 'insights' },
    { action: 'read', resource: 'decisions' },
    { action: 'read', resource: 'team' },
    { action: 'read', resource: 'people' },
    { action: 'read', resource: 'performance' },
    { action: 'read', resource: 'goals' },
    { action: 'read', resource: 'feedback' },
    { action: 'read', resource: 'meetings' },
    { action: 'read', resource: 'analytics' },
    { action: 'read', resource: 'reports' },
    { action: 'read', resource: 'integrations' },
  ],
};
