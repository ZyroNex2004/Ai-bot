import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Navbar from './components/Navbar/Navbar';
import AppRoutes from './routes/AppRoutes';
import { AppContext } from './context/AppContext';

function App() {
  const { isDarkMode, isSidebarOpen } = useContext(AppContext);

  return (
    <div className={`${isDarkMode ? 'dark' : ''} flex min-h-screen`}>
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Wrapper */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 p-6 pt-24">
          <div className="container mx-auto">
            <AppRoutes />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;