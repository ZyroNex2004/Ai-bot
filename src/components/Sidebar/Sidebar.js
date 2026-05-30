import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { FiInbox, FiGrid, FiSettings } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const { isSidebarOpen } = useAppContext();

  const navItems = [
    { path: '/dashboard', icon: <FiGrid />, label: 'Dashboard' },
    { path: '/inbox', icon: <FiInbox />, label: 'Inbox' },
    { path: '/settings', icon: <FiSettings />, label: 'Settings' },
  ];

  return (
    <motion.aside 
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      className={`fixed left-0 top-0 h-screen z-40 bg-gray-100 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b border-gray-200 dark:border-gray-700">
          <h1 className={`text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent ${!isSidebarOpen && 'hidden'}`}>
            AI Reply
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center p-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`
              }
            >
              <span className="w-6 h-6 flex items-center justify-center">{item.icon}</span>
              {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <p className={`text-xs text-gray-500 dark:text-gray-400 text-center ${!isSidebarOpen && 'hidden'}`}>
            v1.0.0
          </p>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;