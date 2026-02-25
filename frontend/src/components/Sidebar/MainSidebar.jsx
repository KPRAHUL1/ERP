import { useState, useEffect } from "react";
import { sidebarMenu } from "./sidebardata";
import { ChevronDown, Menu, PanelLeftClose, PanelRightClose, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { logo } from "../../assets/Logo/logo";

const MainSidebar = ({ collapsed, setCollapsed, setActiveSubMenu, menuData }) => {
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [activeMainMenu, setActiveMainMenu] = useState("Dashboard");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    
    if (currentPath === "/" || currentPath === "/dashboard") {
      setActiveMainMenu("Dashboard");
      setExpandedMenu(null);
      return;
    }

    const activeMenu = sidebarMenu.find(item => {
      if (item.path && currentPath === `/${item.path}`) {
        return true;
      }
      
      if (item.path && currentPath.startsWith(`/${item.path}/`)) {
        return true;
      }
      
      if (item.submenu && item.label === "Entity") {
        return currentPath.startsWith("/entity/");
      }
      
      return false;
    });

    if (activeMenu) {
      setActiveMainMenu(activeMenu.label);
      
      if (activeMenu.label === "Entity" && currentPath.startsWith("/entity/")) {
        setExpandedMenu("Entity");
      }
    } else {
      setActiveMainMenu("Dashboard");
    }
  }, [location.pathname]);

  const handleToggleCollapse = () => {
    setCollapsed(!collapsed);
    if (!collapsed) {
      setExpandedMenu(null);
    }
  };

  const handleExpand = (item) => {
    if (collapsed) return;
    
    if (expandedMenu === item.label) {
      setExpandedMenu(null);
    } else {
      setExpandedMenu(item.label);
    }
  };

  const handleSubMenuClick = (subPath, parentMenu) => {
    setActiveSubMenu(subPath);
    
    if (parentMenu.label === "Entity") {
      const sourceMenu = Array.isArray(menuData) && menuData.length > 0 ? menuData : sidebarMenu;
      const entityModule = sourceMenu.find(m => m.label === 'Entity');
      const entityItem = entityModule?.submenu?.find(e => e.path === subPath);
      const hasNested = Array.isArray(entityItem?.submenu) && entityItem.submenu.length > 0;

      if (hasNested) {
            navigate(`/entity/${subPath}/dashboard`);
      } else {
        navigate(`/entity/${subPath}`);
      }
    } else if (parentMenu.submenu) {
      navigate(`/${parentMenu.path}/${subPath}`);
    } else {
      navigate(`/${subPath}`);
    }
  };

  const handleMainMenuClick = (item) => {
    setActiveMainMenu(item.label);
    
    if (item.submenu) {
      handleExpand(item);
    } else {
      if (item.path) {
        navigate(`/${item.path}`);
      } else if (item.label === "Dashboard") {
        navigate("/dashboard");
      }
      setExpandedMenu(null);
    }
  };

  return (
    <aside
      className={`bg-white h-full shadow-lg transition-all duration-300 ease-in-out ${
        collapsed ? "w-16" : "w-64"
      } relative`}
    >
      <nav className="p-2 space-y-1">
        <div className="flex flex-row items-center justify-between cursor-target gap-2" onClick={handleToggleCollapse}>
          <div className="flex flex-row items-center gap-2"> 
            <img 
              src={logo}
              alt="Roriri Logo" 
              className={`transition-all duration-300 ${
                collapsed ? "h-8 w-8" : "h-10 w-10"
              }`}
            />
            <div 
              className={`transition-all duration-300 overflow-hidden flex-row flex items-center justify-between ${
                collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
              }`}
            >
              <span className="text-xl text-gray-600 cursor-target font-medium whitespace-nowrap">
                ＲＯＲＩＲＩ
              </span>
            </div>
          </div> 
           
          <button 
            onClick={handleToggleCollapse}
            className={`p-2 rounded-md transition-all duration-200 hover:bg-blue-50 ${
              collapsed ? "mx-auto opacity-0 hidden" : ""
            }`}
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? (
              <PanelLeftClose className="text-gray-600 h-5 w-5" />
            ) : (
              <PanelRightClose className="text-gray-600 h-5 w-5" />
            )}
          </button>
        </div>

        {(Array.isArray(menuData) && menuData.length > 0 ? menuData : sidebarMenu).map((item) => {
          const isExpanded = expandedMenu === item.label;
          const isActive = activeMainMenu === item.label;

          return (
            <div key={item.label}>
              <button
                onClick={() => handleMainMenuClick(item)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-all duration-200 relative group ${
                  isActive 
                    ? "bg-blue-100 text-blue-600 shadow-sm" 
                    : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                }`}
                title={collapsed ? item.label : ""}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 transition-colors duration-200 ${
                  isActive ? "text-blue-600" : ""
                }`} />
                
                <div 
                  className={`transition-all duration-300 overflow-hidden flex items-center justify-between flex-1 ${
                    collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                  }`}
                >
                  <span className={`whitespace-nowrap ${
                    isActive ? "font-medium" : ""
                  }`}>
                    {item.label}
                  </span>
                  
                  {item.submenu && (
                    <ChevronDown 
                      className={`w-4 h-4 transition-transform duration-300 flex-shrink-0 ml-2 ${
                        isExpanded ? "rotate-180" : ""
                      }`} 
                    />
                  )}
                </div>
              </button>

           
              {!collapsed && item.submenu && (
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0"
                  }`}
                >
                  <ul className="ml-3 space-y-1 border-l-2 border-blue-100 pl-4">
                    {item.submenu.map((sub, index) => (
                      <li 
                        key={sub.label}
                        style={{
                          transitionDelay: isExpanded ? `${index * 50}ms` : '0ms'
                        }}
                        className={`transform transition-all duration-200 ${
                          isExpanded ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                        }`}
                      >
                        <button
                          onClick={() => handleSubMenuClick(sub.path, item)}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-all duration-200 group"
                        >
                          {sub.icon && (
                            <sub.icon className="w-4 h-4 transition-colors duration-200 group-hover:text-blue-600" />
                          )}
                          <span className="group-hover:font-medium transition-all duration-200">
                            {sub.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default MainSidebar;