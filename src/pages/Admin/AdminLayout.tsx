import React from 'react';
import { Outlet, useNavigate, NavLink } from 'react-router-dom';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-md px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold">SweetCraft Admin</h1>
          <nav className="hidden sm:flex items-center gap-4">
            <NavLink to="/admin/dashboard" className={({isActive})=>`px-2 py-1 rounded ${isActive?'bg-black text-white':'text-gray-700 hover:bg-gray-100'}`}>Dashboard</NavLink>
            <span className="text-xs text-gray-500 border px-2 py-1 rounded">Demo mode: CRUD disabled</span>
          </nav>
        </div>
        <button
          onClick={handleLogout}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
        >
          Logout
        </button>
      </header>
      <main className="p-8">
        <Outlet />
      </main>
    </div>
  );
};
