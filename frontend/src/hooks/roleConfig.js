export const roleBasedAccess = {
  superAdmin: {
    modules: ['all']
  },
  admin: {
    modules: [
      'Dashboard',
      'Entity',
      'Domain', 
      'Official Menu',
      'Asset',
      'Industrial Visit',
      'Expense',
      'Database Report',
      'Social Media',
      'Web Tracking'
    ],
    entities: [
      'roriri-software',
      'nexgenit-academy', 
      'nexgen-college',
      'nexemy',
      'riya-ias',
      'riya-neet',
      'riya-consultancy',
      'rithish-farms',
      'roriri-foundation'
    ],
    restrictedMenus: {
      'domain': [
        'college-training',
        'sales',
        'other-domain'
      ],
      
    }
  },
  manager: {
    modules: [
      'Dashboard',
      'Entity',
      'Asset',
      'Expense',
      'Database Report'
    ],
    entities: [
      'roriri-software',
      'nexgenit-academy',
      'nexgen-college'
    ]
  },
  employee: {
    modules: [
      'Dashboard',
      'Entity'
    ],
    entities: [
      'roriri-software' // Only access to their company
    ],
    restrictedMenus: {
      'roriri-software': [
        'employee', 
        'coordinator',
        'mou'
      ]
    }
  },
  student: {
    modules: [
      'Dashboard',
      'Entity'
    ],
    entities: [
      'nexgenit-academy',
      'nexgen-college',
      'riya-ias',
      'riya-neet'
    ],
    restrictedMenus: {
      'nexgenit-academy': [
        'payment-report', // Students can't see payment reports
        'complaint'
      ]
    }
  },
  intern: {
    modules: [
      'Dashboard',
      'Entity'
    ],
    entities: [
      'roriri-software'
    ],
    restrictedMenus: {
      'roriri-software': [
        'employee',
        'clients',
        'coordinator',
        'mou',
        'meeting-details'
      ]
    }
  },
  user: {
    modules: [
      'Dashboard'
    ],
    entities: []
  }
};

export const hasModuleAccess = (userRole, moduleName) => {
  if (!roleBasedAccess[userRole]) return false;
  
  const userAccess = roleBasedAccess[userRole];
  return userAccess.modules.includes('all') || userAccess.modules.includes(moduleName);
};

export const hasEntityAccess = (userRole, entityPath) => {
  if (!roleBasedAccess[userRole]) return false;
  
  const userAccess = roleBasedAccess[userRole];
  return userAccess.modules.includes('all') || 
         (userAccess.entities && userAccess.entities.includes(entityPath));
};

export const hasMenuAccess = (userRole, entityPath, menuPath) => {
  if (!roleBasedAccess[userRole]) return false;
  
  const userAccess = roleBasedAccess[userRole];
  
  if (userAccess.modules.includes('all')) return true;
  
  // Check if this menu is restricted for the entity/module
  if (userAccess.restrictedMenus && 
      userAccess.restrictedMenus[entityPath] && 
      userAccess.restrictedMenus[entityPath].includes(menuPath)) {
    return false;
  }
  
  return true;
};

// Comprehensive function to filter all levels of menus and submenus
export const filterMenuComprehensive = (menuItem, userRole, parentPath = '') => {
  if (!menuItem) return null;
  
  // If the item has submenu, filter it recursively
  if (Array.isArray(menuItem.submenu)) {
    const filteredSubmenu = menuItem.submenu
      .map(subItem => filterMenuComprehensive(subItem, userRole, menuItem.path))
      .filter(item => item !== null);
    
    // If no submenu items remain after filtering, return null
    if (filteredSubmenu.length === 0) {
      return null;
    }
    
    return { ...menuItem, submenu: filteredSubmenu };
  }
  
  // For items without submenu, check access based on context
  if (menuItem.path) {
    // For Entity module items, check entity access
    if (parentPath === 'entity') {
      return hasEntityAccess(userRole, menuItem.path) ? menuItem : null;
    }
    
    // For other items, check menu access
    return hasMenuAccess(userRole, parentPath || menuItem.path, menuItem.path) ? menuItem : null;
  }
  
  return menuItem;
};

export const getFilteredSidebarMenu = (sidebarMenu, userRole) => {
  if (!userRole) return [];

  // First, filter top-level modules the role can see
  const filteredTopLevel = sidebarMenu.filter(item => hasModuleAccess(userRole, item.label));

  // Then, recursively filter all levels of menus and submenus
  return filteredTopLevel
    .map(item => filterMenuComprehensive(item, userRole))
    .filter(item => item !== null); // Remove any items that became null after filtering
};

// Helper function to check if a menu item should be visible for a specific role
export const isMenuItemVisible = (menuItem, userRole, parentPath = '') => {
  if (!menuItem || !userRole) return false;
  
  // Check if user has access to the module
  if (menuItem.label && !hasModuleAccess(userRole, menuItem.label)) {
    return false;
  }
  
  // Check if user has access to the specific menu item
  if (menuItem.path) {
    if (parentPath === 'entity') {
      return hasEntityAccess(userRole, menuItem.path);
    }
    return hasMenuAccess(userRole, parentPath || menuItem.path, menuItem.path);
  }
  
  return true;
};