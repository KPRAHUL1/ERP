import { useState, useEffect } from 'react';
import { 
  getUserRole, 
  hasMenuAccess, 
  hasEntityAccess, 
  hasEntityMenuAccess, 
  hasActionPermission,
  filterMenusByRole 
} from './permissionUtils';
import { sidebarMenu } from './sidebardata';

export const usePermissions = () => {
  const [userRole, setUserRole] = useState(null);
  const [filteredMenus, setFilteredMenus] = useState([]);

  useEffect(() => {
    const role = getUserRole();
    setUserRole(role);
    
    if (role) {
      const filtered = filterMenusByRole(sidebarMenu);
      setFilteredMenus(filtered);
    }
  }, []);

  return {
    userRole,
    filteredMenus,
    hasMenuAccess,
    hasEntityAccess,
    hasEntityMenuAccess,
    hasActionPermission
  };
};