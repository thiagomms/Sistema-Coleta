import api from './api';

interface LoginResponse {
  message: string;
  user: {
    id: string;
    email: string;
    nome: string;
  };
  token: string;
}

export const authService = {
  async login(email: string, senha: string): Promise<LoginResponse> {
    console.log('Tentando login com:', { email, endpoint: '/auth/login' });
    
    const response = await api.post<LoginResponse>('/auth/login', {
      email,
      senha, // Backend espera 'senha', não 'password'
    });
    
    console.log('Login bem-sucedido:', response.data.user.nome);
    return response.data;
  },

  async validateToken(): Promise<boolean> {
    try {
      const response = await api.get('/auth/validate');
      return response.data.valid === true;
    } catch {
      return false;
    }
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};