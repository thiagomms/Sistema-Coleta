import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import AgendamentoForm from './pages/AgendamentoForm';
import Confirmacao from './pages/Confirmacao';
import Login from './pages/Login';
import AgendamentosList from './pages/admin/AgendamentosList';
import AgendamentoDetails from './pages/admin/AgendamentoDetails';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/agendamento" element={<AgendamentoForm />} />
            <Route path="/confirmacao" element={<Confirmacao />} />
            <Route path="/login" element={<Login />} />
            
            {/* Protected Admin Routes */}
            <Route path="/admin/agendamentos" element={
              <ProtectedRoute>
                <AgendamentosList />
              </ProtectedRoute>
            } />
            <Route path="/admin/agendamentos/:id" element={
              <ProtectedRoute>
                <AgendamentoDetails />
              </ProtectedRoute>
            } />
            
            {/* Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;