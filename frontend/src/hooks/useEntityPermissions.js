import { useEffect, useState } from "react";
import { hasEntityAccess, hasEntityMenuAccess } from "./permissionUtils";
import { sidebarMenu } from "../components/Sidebar/sidebardata";

export const useEntityPermissions = (entityPath) => {
  const [hasAccess, setHasAccess] = useState(false);
  const [availableMenus, setAvailableMenus] = useState([]);

  useEffect(() => {
    if (entityPath) {
      const access = hasEntityAccess(entityPath);
      setHasAccess(access);

      if (access) {
        const entityMenu = sidebarMenu
          .find(menu => menu.label === "Entity")
          ?.submenu?.find(entity => entity.path === entityPath);

        if (entityMenu?.submenu) {
          const filtered = entityMenu.submenu.filter(menu => 
            hasEntityMenuAccess(entityPath, menu.path)
          ).map(menu => {
            if (menu.submenu) {
              const filteredNested = menu.submenu.filter(nested =>
                hasEntityMenuAccess(entityPath, nested.path)
              );
              return { ...menu, submenu: filteredNested };
            }
            return menu;
          });
          
          setAvailableMenus(filtered);
        }
      }
    }
  }, [entityPath]);

  return {
    hasAccess,
    availableMenus,
    checkMenuAccess: (menuPath) => hasEntityMenuAccess(entityPath, menuPath)
  };
};