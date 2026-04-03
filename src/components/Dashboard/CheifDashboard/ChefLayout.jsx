// components/Dashboard/ChefDashboard/ChefLayout.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../../assets/Logo.svg';
import {
  FiHome,
  FiUser,
  FiList,
  FiCalendar,
  FiMail,
  FiDollarSign,
  FiStar,
  FiBell,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
} from 'react-icons/fi';

// Loader component
const Loader = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#DF6853]"></div>
  </div>
);

const ChefLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Show loader when navigating between dashboard pages
  useEffect(() => {
    setPageLoading(true);
    const timer = setTimeout(() => setPageLoading(false), 300);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownOpen && !e.target.closest('.profile-dropdown')) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [dropdownOpen]);

  // Redirect if user not logged in or wrong role
  useEffect(() => {
    if (!user) {
      navigate('/signin', { replace: true });
    } else if (user.role !== 'chef') {
      navigate(`/${user.role}/dashboard`, { replace: true });
    }
  }, [user, navigate]);

  // Don't render layout until user is confirmed
  if (!user || user.role !== 'chef') {
    return <Loader />;
  }

  // Close sidebar on window resize above lg breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [sidebarOpen]);

  const navItems = [
    { to: '/chef/dashboard', label: 'Dashboard', icon: <FiHome /> },
    { to: '/chef/profile', label: 'Profile', icon: <FiUser /> },
    { to: '/chef/menu', label: 'Menu', icon: <FiList /> },
    { to: '/chef/bookings', label: 'Bookings', icon: <FiCalendar /> },
    { to: '/chef/invitations', label: 'Invitations', icon: <FiMail /> },
    { to: '/chef/earnings', label: 'Earnings', icon: <FiDollarSign /> },
    { to: '/chef/reviews', label: 'Reviews', icon: <FiStar /> },
    { to: '/chef/notifications', label: 'Notifications', icon: <FiBell /> },
    { to: '/chef/settings', label: 'Settings', icon: <FiSettings /> },
  ];

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  return (
    <div className="relative min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 transition duration-200 ease-in-out z-30 w-64 bg-gray-800 border-r border-gray-700 flex flex-col`}
      >
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          <div className="flex items-center gap-2 cursor-pointer flex-1 min-w-0">
            <img src={Logo} alt="Logo" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex-shrink-0" />
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-white truncate">Ketchen</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white flex-shrink-0 ml-2"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Sidebar navigation with custom dark scrollbar */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 sidebar-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/chef/dashboard'}
              onClick={() => setSidebarOpen(false)}
            >
              {({ isActive }) => (
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-[#DF6853] text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-[#DF6853]'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition cursor-pointer"
          >
            <span className="text-[#DF6853]"><FiLogOut /></span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main area */}
      <div className="lg:ml-64 flex flex-col min-h-screen">
        <header className="fixed top-0 right-0 left-0 lg:left-64 bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <FiMenu size={24} />
          </button>
          <div className="flex items-center gap-3 ml-auto relative profile-dropdown">
            <span className="text-sm text-gray-300 hidden sm:inline">
              {user?.email}
            </span>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-8 h-8 rounded-full bg-[#DF6853] flex items-center justify-center text-white font-semibold hover:bg-[#b75d49] transition cursor-pointer"
              title="Profile menu"
            >
              {user?.email?.charAt(0).toUpperCase()}
            </button>
            
            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute top-full right-0 mt-2 bg-gray-700 border border-gray-600 rounded-lg shadow-lg z-40 min-w-[200px]">
                <div className="px-4 py-3 border-b border-gray-600">
                  <p className="text-sm text-gray-300">{user?.email}</p>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-3 text-gray-300 hover:text-white hover:bg-[#DF6853] transition rounded-b-lg cursor-pointer"
                >
                  <FiLogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main content – scrollbar hidden */}
        <main className="flex-1 overflow-y-auto bg-gray-900 p-4 md:p-6 mt-16 main-content">
          {pageLoading ? <Loader /> : <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default ChefLayout;