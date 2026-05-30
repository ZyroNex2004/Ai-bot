import React, { createContext, useState, useContext } from 'react';
import { mockEmails, mockTemplates, mockStats, mockActivity } from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState({
    name: 'Alex Developer',
    email: 'alex@aiemailbot.com',
    avatar: 'https://i.pravatar.cc/150?img=11'
  });
  
  const [emails, setEmails] = useState(mockEmails);
  const [templates, setTemplates] = useState(mockTemplates);
  const [stats, setStats] = useState(mockStats);
  const [activities, setActivities] = useState(mockActivity);
  const [notifications, setNotifications] = useState([]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const addNotification = (message, type = 'info') => {
    const newNotif = { id: Date.now(), message, type, time: new Date() };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const value = {
    isDarkMode,
    toggleTheme,
    isSidebarOpen,
    toggleSidebar,
    user,
    emails,
    setEmails,
    templates,
    setTemplates,
    stats,
    activities,
    addNotification,
    notifications,
    setNotifications
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export { AppContext };