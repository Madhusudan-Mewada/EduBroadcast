import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { LogOut, LayoutDashboard, Upload, FolderHeart, CheckSquare, ListVideo, Video, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ThemeToggle } from "../UI/ThemeToggle";

export const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu when route changes
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  if (!user) return null;

  const NavItem = ({ to, icon: Icon, children }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
          isActive
            ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
        }`}
      >
        <Icon className={`w-4 h-4 mr-2 ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-400"}`} />
        {children}
      </Link>
    );
  };

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            {/* Mobile menu button */}
            <div className="flex items-center sm:hidden mr-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center mr-2 shadow-lg shadow-indigo-200">
                <Video className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-700">
                EduCast
              </span>
            </div>
            <div className="hidden sm:ml-8 sm:flex sm:items-center sm:space-x-2">
              {user.role === "teacher" && (
                <>
                  <NavItem to="/teacher/dashboard" icon={LayoutDashboard}>Dashboard</NavItem>
                  <NavItem to="/teacher/upload" icon={Upload}>Upload Content</NavItem>
                  <NavItem to="/teacher/my-content" icon={FolderHeart}>My Content</NavItem>
                </>
              )}
              {user.role === "principal" && (
                <>
                  <NavItem to="/principal/dashboard" icon={LayoutDashboard}>Dashboard</NavItem>
                  <NavItem to="/principal/pending" icon={CheckSquare}>Pending Review</NavItem>
                  <NavItem to="/principal/all-content" icon={ListVideo}>All Content</NavItem>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <ThemeToggle />
            <div className="flex items-center space-x-2 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-full border border-gray-100 dark:border-gray-700 transition-colors">
              <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold text-xs uppercase">
                {user.role[0]}
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize hidden sm:block">{user.role}</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:text-gray-400 dark:hover:text-red-400 dark:hover:bg-red-900/20 rounded-full transition-colors flex items-center"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="sm:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {user.role === "teacher" && (
              <>
                <NavItem to="/teacher/dashboard" icon={LayoutDashboard}>Dashboard</NavItem>
                <NavItem to="/teacher/upload" icon={Upload}>Upload Content</NavItem>
                <NavItem to="/teacher/my-content" icon={FolderHeart}>My Content</NavItem>
              </>
            )}
            {user.role === "principal" && (
              <>
                <NavItem to="/principal/dashboard" icon={LayoutDashboard}>Dashboard</NavItem>
                <NavItem to="/principal/pending" icon={CheckSquare}>Pending Review</NavItem>
                <NavItem to="/principal/all-content" icon={ListVideo}>All Content</NavItem>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
