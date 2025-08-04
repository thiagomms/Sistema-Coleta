import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Package, Phone, Mail, Clock, FileText } from 'lucide-react';
import Header from '../../components/Layout/Header';
import Button from '../../components/UI/Button';
import Select from '../../components/UI/Select';
import StatusBadge from '../../components/UI/StatusBadge';
import { Agendamento } from '../../types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { agendamentoService } from '../../services/agendamentoService';

const AgendamentoDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [agendamento, setAgendamento] = useState<Agendamento | null>(location.state?.agendamento || null);
  const [status, setStatus] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(false);

  // Buscar agendamento do backend se não tiver no state
  useEffect(() => {
    if (!id) {
      // Se não tem ID, redireciona para a lista
      navigate('/admin/agendamentos');
      return;
    }
    
    if (!agendamento && id) {
      fetchAgendamento();
    } else if (agendamento) {
      setStatus(agendamento.status);
      setObservacoes(agendamento.observacoes || '');
    }
  }, [id, agendamento, navigate]);

  const fetchAgendamento = async () => {
    try {
      setFetchingData(true);
      const data = await agendamentoService.getById(id!);
      setAgendamento(data);
      setStatus(data.status);
      setObservacoes(data.observacoes || '');
    } catch (error) {
      console.error('Erro ao buscar agendamento:', error);
    } finally {
      setFetchingData(false);
    }
  };

  if (fetchingData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header title="Detalhes do Agendamento" showAuthInfo />
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-500">Carregando...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!agendamento) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header title="Detalhes do Agendamento" showAuthInfo />
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-500">Agendamento não encontrado.</p>
            <Button onClick={() => navigate('/admin/agendamentos')} className="mt-4">
              Voltar à Lista
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const statusOptions = [
    { value: 'pendente', label: 'Pendente' },
    { value: 'agendado', label: 'Agendado' },
    { value: 'concluido', label: 'Concluído' },
    { value: 'cancelado', label: 'Cancelado' }
  ];

  const needsObservacao = status === 'concluido' || status === 'cancelado';

  const handleUpdateStatus = async () => {
    if (needsObservacao && !observacoes.trim()) {
      alert('Por favor, adicione uma observação para este status.');
      return;
    }

    setLoading(true);
    
    try {
      const updatedAgendamento = await agendamentoService.updateStatus(
        agendamento.id,
        status,
        observacoes.trim() || undefined
      );
      
      console.log('Status atualizado:', updatedAgendamento);
      
      alert('Status atualizado com sucesso!');
      navigate('/admin/agendamentos');
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
      alert('Erro ao atualizar status. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const enderecoCompleto = `${agendamento.ruaEndereco}, ${agendamento.numeroEndereco}, ${agendamento.bairroEndereco}, ${agendamento.cidadeEndereco}`;
  const dataFormatada = format(new Date(agendamento.dataSugerida), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
  const criadoEm = format(new Date(agendamento.criadoEm), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Detalhes do Agendamento" showAuthInfo />
      
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/agendamentos')}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para Lista</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Information */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow-sm rounded-lg border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Agendamento #{agendamento.protocolo}
                  </h2>
                  <StatusBadge status={agendamento.status} />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                  Informações do Cidadão
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Nome</p>
                    <p className="text-gray-900">{agendamento.nomeCompleto}</p>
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
                      <p className="text-sm font-medium text-gray-700">Tipos de Material</p>
                      <p className="text-gray-900">{agendamento.materiais?.map(m => m.nome).join(', ') || 'Não especificado'}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Data Sugerida</p>
                      <p className="text-gray-900">{dataFormatada}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Criado em</p>
                      <p className="text-gray-900">{criadoEm}</p>
                    </div>
                  </div>

                  {agendamento.observacoes && (
                    <div className="flex items-start space-x-3">
                      <FileText className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">Observações</p>
                        <p className="text-gray-900">{agendamento.observacoes}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Status Management */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow-sm rounded-lg border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-base font-semibold text-gray-900">
                  Status do Agendamento
                </h3>
              </div>

              <div className="p-6 space-y-4">
                <Select
                  label="Status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  options={statusOptions}
                />

                {needsObservacao && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Observações *
                    </label>
                    <textarea
                      value={observacoes}
                      onChange={(e) => setObservacoes(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                      placeholder="Adicione detalhes sobre a finalização ou cancelamento..."
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Obrigatório para status "Concluído" ou "Cancelado"
                    </p>
                  </div>
                )}

                <Button
                  onClick={handleUpdateStatus}
                  loading={loading}
                  disabled={status === agendamento.status && observacoes === agendamento.observacoes}
                  className="w-full"
                >
                  {loading ? 'Atualizando...' : 'Atualizar Status'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgendamentoDetails;