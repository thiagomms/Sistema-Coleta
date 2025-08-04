import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Verifica se foi um logout voluntário
    const wasVoluntaryLogout = sessionStorage.getItem('voluntaryLogout');
    
    if (wasVoluntaryLogout) {
      // Se foi logout voluntário, não define needsAuth
      return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }
    
    // Passa a rota tentada como state para mostrar mensagem no login
    return <Navigate to="/login" state={{ from: location.pathname, needsAuth: true }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;