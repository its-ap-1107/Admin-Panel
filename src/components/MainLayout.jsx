import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const MainLayout = () => {
  return (
    <div className="app-shell">
      <Navbar />

      <div className="app-body">
        <Sidebar />
        <main className="app-content container-fluid py-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
    