import React, { useContext } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import LoginRoutes from './pages/login/index';
import { ToastContainer } from 'react-toastify';
import PageNotFound from './pages/notFound/PageNotFound';
import AdminRoutes from './pages/admin';
import { UsersProvider } from './context/UsersContext';
import { AuthContext } from './context/AuthProvider';

function App() {
  const { authCredentials } = useContext(AuthContext);
  const isAuthenticated = !!authCredentials;

  return (
    <UsersProvider>
      <ToastContainer />
      <Routes>
        {/* Landing route – send users to the right place */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Public auth routes */}
        <Route
          path="/login/*"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginRoutes />
          }
        />

        {/* Protected admin area */}
        <Route
          path="/dashboard/*"
          element={
            isAuthenticated ? (
              <AdminRoutes />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* 404 */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </UsersProvider>
  );
}

export default App;
