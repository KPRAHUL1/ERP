import { rolePermissions, ROLES } from './rolePermission';

export const getUserRole = () => {
  return localStorage.getItem('role') || null;
};

export const hasMenuAccess = (menuLabel, userRole = null) => {
  const role = userRole || getUserRole();
  if (!role || !rolePermissions[role]) return false;
  
  const permissions = rolePermissions[role];
  
  // Super admin has access to everything
  if (permissions.menus.includes('*')) return true;
  
  return permissions.menus.includes(menuLabel);
};

export const hasEntityAccess = (entityPath, userRole = null) => {
  const role = userRole || getUserRole();
  if (!role || !rolePermissions[role]) return false;
  
  const permissions = rolePermissions[role];
  
  // Super admin has access to everything
  if (permissions.entities && permissions.entities.includes('*')) return true;
  
  return permissions.entities && permissions.entities.includes(entityPath);
};

export const hasEntityMenuAccess = (entityPath, menuPath, userRole = null) => {
  const role = userRole || getUserRole();
  if (!role || !rolePermissions[role]) return false;
  
  const permissions = rolePermissions[role];
  
  // Super admin has access to everything
  if (permissions.entities && permissions.entities.includes('*')) return true;
  
  // Check if user has access to the entity first
  if (!hasEntityAccess(entityPath, role)) return false;
  
  // If no specific entity menus are defined, allow all menus for that entity
  if (!permissions.entityMenus || !permissions.entityMenus[entityPath]) return true;
  
  return permissions.entityMenus[entityPath].includes(menuPath);
};

export const hasActionPermission = (action, userRole = null) => {
  const role = userRole || getUserRole();
  if (!role || !rolePermissions[role]) return false;
  
  const permissions = rolePermissions[role];
  
  // Super admin can do everything
  if (permissions.actions.includes('*')) return true;
  
  return permissions.actions.includes(action);
};

export const filterMenusByRole = (menus, userRole = null) => {
  const role = userRole || getUserRole();
  if (!role) return [];
  
  return menus.filter(menu => {
    // Check main menu access
    if (!hasMenuAccess(menu.label, role)) return false;
    
    // Filter submenu items if they exist
    if (menu.submenu) {
      if (menu.label === 'Entity') {
        // For Entity menu, filter entities based on role
        menu.submenu = menu.submenu.filter(entity => 
          hasEntityAccess(entity.path, role)
        );
        
        // Further filter entity submenus
        menu.submenu = menu.submenu.map(entity => {
          if (entity.submenu) {
            entity.submenu = entity.submenu.filter(subMenu => 
              hasEntityMenuAccess(entity.path, subMenu.path, role)
            );
            
            // Filter nested submenus
            entity.submenu = entity.submenu.map(subMenu => {
              if (subMenu.submenu) {
                subMenu.submenu = subMenu.submenu.filter(nestedMenu =>
                  hasEntityMenuAccess(entity.path, nestedMenu.path, role)
                );
              }
              return subMenu;
            });
          }
          return entity;
        });
      } else {
        // For other menus, keep all submenus (can be customized further)
        // You can add specific filtering logic here if needed
      }
    }
    
    return true;
  });
};
