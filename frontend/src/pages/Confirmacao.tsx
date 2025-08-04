import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Package, Phone, Mail } from 'lucide-react';
import Header from '../components/Layout/Header';
import Button from '../components/UI/Button';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface AgendamentoConfirmacao {
  protocolo: string;
  nomeCompleto: string;
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
  };
  telefone: string;
  email?: string;
  tiposMaterial: string[];
  dataSugerida: string;
  status: string;
  criadoEm: string;
}

const Confirmacao: React.FC = () => {
  const navigate = useNavigate();
  const [agendamento, setAgendamento] = useState<AgendamentoConfirmacao | null>(null);

  useEffect(() => {
    const lastAgendamento = localStorage.getItem('lastAgendamento');
    if (lastAgendamento) {
      setAgendamento(JSON.parse(lastAgendamento));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!agendamento) {
    return null;
  }

  const enderecoCompleto = `${agendamento.ruaEndereco}, ${agendamento.numeroEndereco}, ${agendamento.bairroEndereco}, ${agendamento.cidadeEndereco}`;
  const dataFormatada = format(new Date(agendamento.dataSugerida), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Agendamento Confirmado!" />
      
      <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-sm rounded-lg border border-gray-200">
          {/* Success Header */}
          <div className="px-6 py-6 border-b border-gray-200 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Agendamento Confirmado!
            </h2>
            <p className="text-gray-600">
              Seu agendamento foi realizado com sucesso. Por favor, guarde o número do protocolo para futuras consultas.
            </p>
          </div>

          {/* Protocol Number */}
          <div className="px-6 py-4 bg-green-50 border-b border-green-100">
            <div className="text-center">
              <p className="text-sm font-medium text-green-800 mb-1">Número de Protocolo</p>
              <p className="text-2xl font-bold text-green-900 font-mono tracking-wider">
                {agendamento.protocolo}
              </p>
            </div>
          </div>

          {/* Resumo do Agendamento */}
          <div className="px-6 py-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Resumo do Agendamento
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Data</p>
                  <p className="text-gray-900">{dataFormatada}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Endereço</p>
                  <p className="text-gray-900">{enderecoCompleto}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Package className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Tipo de Material</p>
                  <p className="text-gray-900">{agendamento.materiais?.map(m => m.nome).join(', ') || 'Não especificado'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Telefone</p>
                  <p className="text-gray-900">{agendamento.telefone}</p>
                </div>
              </div>

              {agendamento.email && (
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">E-mail</p>
                    <p className="text-gray-900">{agendamento.email}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Next Steps */}
          <div className="px-6 py-4 bg-blue-50 border-t border-blue-100">
            <h4 className="text-sm font-medium text-blue-900 mb-2">Próximos passos:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Aguarde o contato da nossa equipe para confirmação do horário</li>
              <li>• Prepare os materiais para coleta na data agendada</li>
              <li>• Em caso de dúvidas, entre em contato informando o protocolo</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="px-6 py-4 flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => navigate('/agendamento')}
              className="flex-1"
            >
              Novo Agendamento
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="flex-1"
            >
              Voltar ao Início
            </Button>
            <Button
              variant="outline"
              onClick={() => window.print()}
              className="flex-1"
            >
              Imprimir Comprovante
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmacao;