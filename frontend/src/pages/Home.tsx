import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Shield, Recycle, Users } from 'lucide-react';
import Header from '../components/Layout/Header';
import Button from '../components/UI/Button';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header title="Sistema de Coleta de Recicláveis" />
      
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="bg-green-600 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <Recycle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sistema de Coleta de Recicláveis
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Contribua para um meio ambiente mais sustentável. Agende a coleta de seus materiais 
            recicláveis de forma prática e segura.
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Card Cidadão */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Cidadão</h2>
                  <p className="text-green-100">Agende sua coleta</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Agendar Coleta de Recicláveis
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Solicite a coleta de materiais recicláveis em sua residência de forma 
                  rápida e gratuita. Informe seus dados, tipos de materiais e data desejada.
                </p>
              </div>

              {/* <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Processo simples e rápido</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Múltiplos tipos de materiais</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Protocolo de acompanhamento</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Sem necessidade de cadastro</span>
                </div>
              </div> */}

              <Button
                onClick={() => navigate('/agendamento')}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg font-medium"
                size="lg"
              >
                Agendar Coleta
              </Button>
            </div>
          </div>

          {/* Card Administrador */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Administrador</h2>
                  <p className="text-blue-100">Área restrita</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Gerenciar Agendamentos
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Acesse a área administrativa para visualizar, filtrar e gerenciar 
                  todos os agendamentos de coleta realizados pelos cidadãos.
                </p>
              </div>

              {/* <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Listagem completa de agendamentos</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Filtros por data e status</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Atualização de status</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Acesso seguro e protegido</span>
                </div>
              </div> */}

              <Button
                onClick={() => navigate('/login')}
                variant="secondary"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-medium"
                size="lg"
              >
                Fazer Login
              </Button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-green-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900">
                Sistema FIESC – DICORP
              </h3>
            </div>
            <p className="text-gray-600">
              Diretoria de Desenvolvimento Industrial e Corporativo
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Contribuindo para um futuro mais sustentável através da coleta seletiva
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;