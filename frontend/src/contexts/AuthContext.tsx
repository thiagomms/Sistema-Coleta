import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthContextType } from '../types';
import { authService } from '../services/authService';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await authService.login(email, password);
      
      const userSession = {
        id: response.user.id,
        email: response.user.email,
        nome: response.user.nome
      };
      
      // Armazenar token e usuário
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(userSession));
      
      setUser(userSession);
      setIsAuthenticated(true);
      
      return { success: true };
    } catch (error: any) {
      console.error('Erro no login:', error);
      
      // Melhor tratamento de erros
      let errorMessage = 'Erro ao fazer login. Tente novamente.';
      
      if (error.response?.status === 401) {
        errorMessage = 'Email ou senha incorretos. Verifique suas credenciais.';
      } else if (error.response?.status === 404) {
        errorMessage = 'Serviço de autenticação não encontrado. Verifique se o servidor está rodando.';
      } else if (error.code === 'ERR_NETWORK') {
        errorMessage = 'Sem conexão com o servidor. Verifique se o backend está rodando em http://localhost:3333';
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      }
      
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    authService.logout();
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};