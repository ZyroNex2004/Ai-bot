import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { FiUser, FiKey, FiBell, FiMoon, FiSave } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Settings = () => {
  const { user, isDarkMode, toggleTheme } = useAppContext();

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="space-y-6 max-w-4xl"
    >
      <h1 className="text-3xl font-bold dark:text-white">Settings</h1>

      {/* Profile Section */}
      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex items-center gap-3 mb-6">
          <FiUser className="w-6 h-6 text-blue-500" />
          <h2 className="text-xl font-semibold dark:text-white">Profile</h2>
        </div>
        <div className="flex items-center gap-6">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-20 h-20 rounded-xl object-cover border-2 border-blue-500" 
          />
          <div className="flex-1 space-y-4">
            <div>
              <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Name</label>
              <input 
                type="text" 
                defaultValue={user.name} 
                className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 outline-none dark:text-white" 
              />
            </div>
            <div>
              <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Email</label>
              <input 
                type="email" 
                defaultValue={user.email} 
                className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 outline-none dark:text-white" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* API Configuration */}
      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex items-center gap-3 mb-6">
          <FiKey className="w-6 h-6 text-purple-500" />
          <h2 className="text-xl font-semibold dark:text-white">API Configuration</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">API Key</label>
            <input 
              type="password" 
              defaultValue="sk-••••••••••••••••••••••••" 
              className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 outline-none dark:text-white" 
            />
          </div>
          <div>
            <label className="block text-sm text-gray-500 dark:text-gray-400 mb-1">AI Model</label>
            <select className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 outline-none dark:text-white">
              <option>GPT-4</option>
              <option>GPT-3.5 Turbo</option>
              <option>Claude 3</option>
            </select>
          </div>
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FiMoon className="w-6 h-6 text-yellow-500" />
            <div>
              <h2 className="text-xl font-semibold dark:text-white">Dark Mode</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Toggle dark/light theme</p>
            </div>
          </div>
          <button 
            onClick={toggleTheme} 
            className={`w-14 h-8 rounded-full p-1 transition-colors ${isDarkMode ? 'bg-blue-600' : 'bg-gray-300'}`}
          >
            <div className={`w-6 h-6 rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex items-center gap-3 mb-6">
          <FiBell className="w-6 h-6 text-orange-500" />
          <h2 className="text-xl font-semibold dark:text-white">Notifications</h2>
        </div>
        <div className="space-y-4">
          {['Email Notifications', 'AI Reply Alerts', 'Follow-up Reminders', 'Weekly Reports'].map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="dark:text-gray-200">{item}</span>
              <button className="w-12 h-6 rounded-full bg-green-500 p-1">
                <div className="w-4 h-4 rounded-full bg-white translate-x-6" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <motion.button 
        whileHover={{ scale: 1.02 }} 
        whileTap={{ scale: 0.98 }} 
        className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl flex items-center justify-center gap-2"
      >
        <FiSave /> Save Changes
      </motion.button>
    </motion.div>
  );
};

export default Settings;