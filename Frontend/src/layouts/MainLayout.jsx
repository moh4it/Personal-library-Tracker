import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';

const MainLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - Fixed width */}
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* The current route page will be injected here */}
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;