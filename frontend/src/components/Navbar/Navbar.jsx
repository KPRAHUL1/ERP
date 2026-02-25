import { Bell, Search, User, ChevronRight, Home } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { sidebarMenu } from '../Sidebar/sidebardata';

const Navbar = () => {
  const location = useLocation();

  const getBreadcrumb = () => {
    const currentPath = location.pathname;
    
    // Handle root and dashboard paths
    if (currentPath === "/" || currentPath === "/dashboard") {
      return [{ label: "Dashboard", path: "/dashboard", isActive: true }];
    }

    const pathParts = currentPath.split('/').filter(Boolean);
    
    // Handle entity routes with nested structure
    if (pathParts[0] === 'entity') {
      const breadcrumbs = [];
      
      // Add Entity root
      breadcrumbs.push({ 
        label: "Entity", 
        path: "/entity", 
        isActive: false 
      });

      if (pathParts.length >= 2) {
        const entityMenu = sidebarMenu.find(item => item.label === "Entity");
        const company = entityMenu?.submenu?.find(sub => sub.path === pathParts[1]);
        
        breadcrumbs.push({ 
          label: company?.label || pathParts[1], 
          path: `/entity/${pathParts[1]}`, 
          isActive: pathParts.length === 2 
        });

        // Handle company pages (like dashboard, enquiry-details, etc.)
        if (pathParts.length >= 3) {
          const page = company?.submenu?.find(sub => sub.path === pathParts[2]);
          
          breadcrumbs.push({ 
            label: page?.label || pathParts[2], 
            path: `/entity/${pathParts[1]}/${pathParts[2]}`, 
            isActive: pathParts.length === 3 
          });

          // Handle nested pages (like project-enquiry, all-enquiry)
          if (pathParts.length >= 4) {
            const parentPage = company?.submenu?.find(sub => sub.path === pathParts[2]);
            const nestedPage = parentPage?.submenu?.find(sub => sub.path === pathParts[3]);
            
            if (nestedPage) {
              breadcrumbs.push({
                label: nestedPage.label,
                path: `/entity/${pathParts[1]}/${pathParts[2]}/${pathParts[3]}`,
                isActive: true
              });
            }
          } else {
            // Mark the last item as active if no nested page
            breadcrumbs[breadcrumbs.length - 1].isActive = true;
          }
        }
      }

      return breadcrumbs;
    }

    // Handle other main menu routes
    const mainMenuItem = sidebarMenu.find(item => {
      if (!item.path) return false;
      return currentPath === `/${item.path}` || currentPath.startsWith(`/${item.path}/`);
    });
    
    if (mainMenuItem) {
      return [{ 
        label: mainMenuItem.label, 
        path: `/${mainMenuItem.path}`, 
        isActive: true 
      }];
    }

    // Fallback for unknown routes
    return [{ 
      label: "Page Not Found", 
      path: currentPath, 
      isActive: true 
    }];
  };

  const breadcrumbs = getBreadcrumb();

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      // Implement search functionality here
      console.log('Search:', e.target.value);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/signin';
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        {/* Left side - Breadcrumbs */}
        <div className="flex items-center space-x-4 flex-1">
          {/* Desktop breadcrumbs */}
          <div className="hidden md:block">
            <nav className="flex items-center space-x-2 text-sm">
              {breadcrumbs.map((crumb, index) => (
                <div key={crumb.path} className="flex items-center">
                  {index > 0 && (
                    <ChevronRight className="h-4 w-4 text-gray-400 mx-2" />
                  )}
                  {crumb.isActive ? (
                    <span className="text-blue-600 font-medium transition-colors duration-200">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      to={crumb.path}
                      className="text-gray-500 hover:text-blue-600 transition-colors duration-200 hover:underline"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Mobile breadcrumb - show only current page */}
          {/* <div className="block md:hidden flex items-center space-x-2">
            <Home className="h-4 w-4 text-gray-400" />
            <span className="text-blue-600 font-medium text-sm">
              {breadcrumbs[breadcrumbs.length - 1]?.label}
            </span>
          </div> */}
        </div>

        {/* Right side - Search and User Actions */}
        <div className="flex items-center space-x-4">
          {/* Desktop search */}
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search..."
              onKeyPress={handleSearch}
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 transition-all duration-200 text-sm"
            />
          </div>
          
          {/* Mobile search button */}
          <button className="p-2 text-gray-400 hover:text-blue-600 sm:hidden transition-colors duration-200 rounded-md hover:bg-blue-50">
            <Search className="h-5 w-5" />
          </button>
          
          {/* Notifications */}
          <button className="p-2 text-gray-400 hover:text-blue-600 relative transition-colors duration-200 rounded-md hover:bg-blue-50">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>
          
          {/* User Profile */}
          <div className="flex items-center space-x-3 group">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-200">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="hidden md:block">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-700">
                  {localStorage.getItem('role')?.charAt(0).toUpperCase() + 
                   localStorage.getItem('role')?.slice(1) || 'User'}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs text-gray-500 hover:text-red-500 transition-colors duration-200 text-left"
                >
                  Logout
                </button>
              </div>
            </div>
            
            {/* Mobile logout button */}
            <button
              onClick={handleLogout}
              className="md:hidden text-xs text-gray-500 hover:text-red-500 transition-colors duration-200 px-2 py-1 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;