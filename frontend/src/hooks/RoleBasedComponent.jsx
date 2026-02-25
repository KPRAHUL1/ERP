import React from 'react';
import { hasMenuAccess, hasEntityAccess, hasEntityMenuAccess, hasActionPermission } from './permissionUtils';

const RoleBasedComponent = ({ 
  children, 
  requiredMenu, 
  requiredEntity, 
  requiredEntityMenu, 
  requiredAction,
  fallback = null 
}) => {
  // Check menu access
  if (requiredMenu && !hasMenuAccess(requiredMenu)) {
    return fallback;
  }

  // Check entity access
  if (requiredEntity && !hasEntityAccess(requiredEntity)) {
    return fallback;
  }

  // Check entity menu access
  if (requiredEntity && requiredEntityMenu && !hasEntityMenuAccess(requiredEntity, requiredEntityMenu)) {
    return fallback;
  }

  // Check action permission
  if (requiredAction && !hasActionPermission(requiredAction)) {
    return fallback;
  }

  return children;
};

export default RoleBasedComponent;