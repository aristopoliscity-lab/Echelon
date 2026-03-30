import React from 'react';
import { Navigate } from 'react-router-dom';
import { UserRole, ROLE_PERMISSIONS, Permission } from '@/src/types/auth';

interface RoleGateProps {
  children: React.ReactNode;
  role: UserRole | null;
  requiredPermission?: Permission;
  fallback?: React.ReactNode;
}

export function RoleGate({ children, role, requiredPermission, fallback }: RoleGateProps) {
  if (!role) {
    return <Navigate to="/" replace />;
  }

  if (requiredPermission) {
    const permissions = ROLE_PERMISSIONS[role];
    const hasPermission = permissions.some(p => 
      (p.action === requiredPermission.action || p.action === 'admin') && 
      p.resource === requiredPermission.resource
    );

    if (!hasPermission) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4 text-center p-6">
          <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center">
            <span className="text-2xl text-error">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-primary-container">Access Restricted</h2>
          <p className="text-on-surface-variant max-w-md">
            Your current role ({role}) does not have permission to access this {requiredPermission.resource} feature.
          </p>
          {fallback}
        </div>
      );
    }
  }

  return <>{children}</>;
}
