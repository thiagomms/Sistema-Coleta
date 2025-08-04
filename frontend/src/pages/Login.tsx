import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, User } from 'lucide-react';
import Header from '../components/Layout/Header';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import ErrorAlert from '../components/UI/ErrorAlert';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [authError, setAuthError] = useState(false);

  // Verifica se foi redirecionado por não estar autenticado
  useEffect(() => {
    // Verifica se foi um logout voluntário
    const wasVoluntaryLogout = sessionStorage.getItem('voluntaryLogout');
    
    if (wasVoluntaryLogout) {
      // Limpa o flag
      sessionStorage.removeItem('voluntaryLogout');
    } else if (location.state?.needsAuth) {
      // Só mostra a mensagem se não foi um logout voluntário
      setAuthError(true);
      setError('Você precisa estar autenticado para acessar esta página.');
    }
  }, [location]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Só limpa o erro de login se não for um erro de autenticação/redirecionamento
    if (error && !authError) {
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        // Sempre redireciona para a lista de agendamentos após login
        navigate('/admin/agendamentos');
        setAuthError(false); // Limpa o erro de autenticação
      } else {
        // Mostra o erro específico retornado
        const errorMsg = result.error || 'Erro ao fazer login';
        console.log('🔴 Erro de login:', errorMsg);
        setError(errorMsg);
        
        // Garante que não é erro de redirecionamento
        setAuthError(false);
        
        // Vibra o formulário para chamar atenção
        const form = document.querySelector('form');
        if (form) {
          form.classList.add('animate-shake');
          setTimeout(() => form.classList.remove('animate-shake'), 500);
        }
        
        // Foca no campo de email para facilitar correção depois de um delay maior
        setTimeout(() => {
          const emailInput = document.querySelector('input[type="email"]') as HTMLInputElement;
          if (emailInput) {
            emailInput.focus();
            emailInput.select();
          }
        }, 1000); // Aumentado para 1 segundo
      }
    } catch (error) {
      setError('Erro inesperado. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Admin Login" />
      
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="bg-white shadow-sm rounded-lg border border-gray-200 p-8">
            <div className="text-center mb-8">
              <div className="bg-green-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
              <p className="text-gray-600 mt-2">
                Acesse a área administrativa para gerenciar agendamentos
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Digite seu e-mail"
                  required
                />

                <Input
                  label="Password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="Digite sua senha"
                  required
                />
              </div>

              {/* Alerta de redirecionamento (permanente até login) */}
              {authError && error && (
                <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-4 mb-4">
                  <div className="flex items-start">
                    <svg className="h-6 w-6 text-amber-600 mr-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM8.5 8.5a1.5 1.5 0 113 0v4a1.5 1.5 0 01-3 0v-4zm2.25-3.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" clipRule="evenodd" />
                    </svg>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-1">
                        AUTENTICAÇÃO NECESSÁRIA
                      </h3>
                      <p className="text-sm text-amber-700">
                        {error}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Alerta de erro de login (com timer) */}
              {!authError && error && (
                <ErrorAlert 
                  message={error}
                  duration={15} // Aumentado para 15 segundos
                  onClose={() => setError('')}
                />
              )}

              <Button
                type="submit"
                loading={loading}
                className="w-full"
                size="lg"
              >
                {loading ? 'Entrando...' : 'Login'}
              </Button>

              <div className="mt-4 text-center">
                <a 
                  href="/"
                  className="text-sm text-gray-600 hover:text-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Voltar ao início
                </a>
              </div>
            </form>

            {/* Credenciais reais */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-800 font-medium mb-2">Credenciais de acesso:</p>
              <p className="text-sm text-blue-700">E-mail: admin@coletareciclaveis.com</p>
              <p className="text-sm text-blue-700">Senha: admin123</p>
              <div className="mt-2 pt-2 border-t border-blue-200">
                <p className="text-xs text-blue-600">Servidor: http://localhost:3333</p>
                <p className="text-xs text-blue-600">Certifique-se que o backend está rodando!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;