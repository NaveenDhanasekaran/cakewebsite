import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { AuthProvider } from './hooks/useAuth.tsx';
import { LoginPage } from './pages/Admin/LoginPage.tsx';
import { DashboardPage } from './pages/Admin/DashboardPage.tsx';
import { AdminLayout } from './pages/Admin/AdminLayout.tsx';
import { ProductsPage } from './pages/Admin/ProductsPage.tsx';
import { CoursesPage } from './pages/Admin/CoursesPage.tsx';
import { BlogPage } from './pages/Admin/BlogPage.tsx';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem('admin_token');
  return token ? children : <Navigate to="/admin/login" />;
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public pages */}
          <Route path="/*" element={<App />} />
          <Route path="/admin/login" element={<LoginPage />} />
          <Route 
            path="/admin" 
            element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}
          >
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route index element={<Navigate to="/admin/dashboard" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>
);
