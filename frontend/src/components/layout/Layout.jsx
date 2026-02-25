import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import MainSidebar from "../Sidebar/MainSidebar";
import SubSidebar from "../Sidebar/SubSidebar";
import Navbar from "../Navbar/Navbar";
import { sidebarMenu } from "../Sidebar/sidebardata";
import { getFilteredSidebarMenu } from "../../hooks/roleConfig";

const Layout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [showSubSidebar, setShowSubSidebar] = useState(false);
  const location = useLocation();
  const [menuData, setMenuData] = useState([]);

  useEffect(() => {
    const userRole = localStorage.getItem('role');
    const filtered = getFilteredSidebarMenu(sidebarMenu, userRole);
    setMenuData(filtered);
  }, []);

  useEffect(() => {
    const currentPath = location.pathname;
    
    if (currentPath.startsWith("/entity/") && currentPath !== "/entity") {
      const pathParts = currentPath.split('/').filter(Boolean);
      if (pathParts.length >= 2) {
        const entityPath = pathParts[1];
        setActiveSubMenu(entityPath); // e.g., "roriri-software"

        const entityModule = menuData.find(m => m.label === 'Entity');
        const entityItem = entityModule?.submenu?.find(e => e.path === entityPath);
        const hasNested = Array.isArray(entityItem?.submenu) && entityItem.submenu.length > 0;

        setShowSubSidebar(hasNested);
        setCollapsed(hasNested); 
      }
    } else {
      setShowSubSidebar(false);
      setActiveSubMenu(null);
      setCollapsed(false);
    }
  }, [location.pathname, menuData]);

  const handleCloseSubSidebar = () => {
    setShowSubSidebar(false);
    setActiveSubMenu(null);
    setCollapsed(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <MainSidebar 
        collapsed={collapsed} 
        setCollapsed={setCollapsed}
        setActiveSubMenu={setActiveSubMenu}
        menuData={menuData}
      />
      
      {showSubSidebar && activeSubMenu && (
        <SubSidebar 
          activeSubMenu={activeSubMenu}
          onClose={handleCloseSubSidebar}
          menuData={menuData}
        />
      )}
      
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        
        <main className="flex-1 overflow-auto bg-gray-50 p-6">
          <div className="max-w-full mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;