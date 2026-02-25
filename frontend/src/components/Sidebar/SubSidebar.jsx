import { ChevronDown, ChevronRight, PanelLeftClose } from "lucide-react";
import { sidebarMenu } from "./sidebardata";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const SubSidebar = ({ activeSubMenu, onClose, menuData }) => {
  const [activeSubMenuItem, setActiveSubMenuItem] = useState("");
  const [expandedItems, setExpandedItems] = useState(new Set());
  const location = useLocation();
  const navigate = useNavigate();
  
  const sourceMenu = Array.isArray(menuData) && menuData.length > 0 ? menuData : sidebarMenu;
  const entityMenu = sourceMenu.find((item) => item.label === "Entity");
  const active = entityMenu?.submenu?.find((s) => s.path === activeSubMenu);

  useEffect(() => {
    const currentPath = location.pathname;
    const pathParts = currentPath.split('/').filter(Boolean);
    
    if (pathParts[0] === 'entity' && pathParts.length >= 3) { 
      if (pathParts.length === 3) {
        setActiveSubMenuItem(pathParts[2]);
      }
      else if (pathParts.length >= 4) {
        setActiveSubMenuItem(pathParts[3]);
        setExpandedItems(prev => new Set(prev).add(pathParts[2]));
      }
    } else {
      setActiveSubMenuItem("dashboard");
    }
  }, [location.pathname]);

  const toggleExpanded = (itemPath) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemPath)) {
        newSet.delete(itemPath);
      } else {
        newSet.add(itemPath);
      }
      return newSet;
    });
  };

  const handleMenuItemClick = (sub, isNested = false, parentPath = null) => {
    let targetPath;
    
    if (isNested) {
      targetPath = `/entity/${activeSubMenu}/${parentPath}/${sub.path}`;
    } else if (sub.submenu && sub.submenu.length > 0) {
      toggleExpanded(sub.path);
      return;
    } else {
      targetPath = `/entity/${activeSubMenu}/${sub.path}`;
    }
    setActiveSubMenuItem(sub.path);
    navigate(targetPath);
  };

  const renderSubMenuItem = (sub, level = 0) => {
    const hasSubMenu = sub.submenu && sub.submenu.length > 0;
    const isExpanded = expandedItems.has(sub.path);
    const isActiveSubItem = activeSubMenuItem === sub.path;
    const paddingLeft = level === 0 ? "px-3" : "px-6";

    return (
      <div key={sub.label}>
        <button
          className={`w-full cursor-pointer flex items-center justify-between ${paddingLeft} py-2 rounded-md transition-all duration-200 ${
            isActiveSubItem
              ? "bg-blue-100 text-blue-600 shadow-sm"
              : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
          }`}
          onClick={() => handleMenuItemClick(sub)}
        >
          <span className={`flex gap-3 items-center transition-all duration-200 ${
            isActiveSubItem ? "font-medium" : ""
          }`}>
            {sub.icon && (
              <sub.icon className={`h-5 w-5 transition-all duration-200 ${
                isActiveSubItem ? "text-blue-600" : ""
              }`} />
            )}
            <span>{sub.label}</span>
          </span>
          
          {hasSubMenu && (
            <div className="transition-transform duration-300 ease-in-out">
              {isExpanded ? (
                <ChevronDown className="h-4 w-4 transform transition-transform duration-300" />
              ) : (
                <ChevronRight className="h-4 w-4 transform transition-transform duration-300" />
              )}
            </div>
          )}
        </button>
        {hasSubMenu && (
          <div 
            className={`ml-4 overflow-hidden transition-all duration-300 ease-in-out ${
              isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
            style={{
              transform: isExpanded ? 'translateY(0)' : 'translateY(-10px)',
            }}
          >
            <div className="space-y-1 mt-1 pb-1">
              {sub.submenu.map((nestedSub, index) => {
                const isActiveNestedItem = activeSubMenuItem === nestedSub.path;
                
                return (
                  <button
                    key={nestedSub.label}
                    onClick={() => handleMenuItemClick(nestedSub, true, sub.path)}
                    className={`w-full text-left block px-6 py-2 rounded-md transition-all duration-200 text-sm transform ${
                      isActiveNestedItem
                        ? "bg-blue-50 text-blue-600 border-l-2 scale-[1.02]"
                        : "text-gray-500 hover:bg-gray-50 hover:text-blue-600 hover:scale-[1.01]"
                    }`}
                    style={{
                      transitionDelay: isExpanded ? `${index * 50}ms` : '0ms',
                      animationDelay: isExpanded ? `${index * 50}ms` : '0ms'
                    }}
                  >
                    <span className={`flex gap-2 items-center transition-all duration-200 ${
                      isActiveNestedItem ? "font-medium" : ""
                    }`}>
                      {nestedSub.icon && (
                        <nestedSub.icon className={`h-4 w-4 transition-all duration-200 ${
                          isActiveNestedItem ? "text-blue-600 scale-110" : ""
                        }`} />
                      )}
                      <span className="text-md">{nestedSub.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="w-64 bg-white relative shadow-md transition-all duration-300">
      <div className="flex justify-between items-center p-2 py-4 text-blue-500 shadow-sm border-b border-gray-100">
        <h2 className="font-semibold text-lg">{active?.label}</h2>
        <button 
          onClick={onClose} 
          className="cursor-pointer hover:bg-blue-50 p-2 rounded-md transition-colors duration-200"
          title="Close sidebar"
        >
          <PanelLeftClose className="h-5 w-5" />
        </button>
      </div>
      
      <nav className="p-2 space-y-1 max-h-[calc(100vh-80px)] overflow-y-auto">
        {active?.submenu?.map((sub) => renderSubMenuItem(sub))}
      </nav>
    </aside>
  );
};

export default SubSidebar;