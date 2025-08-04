import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Eye, Calendar, X } from 'lucide-react';
import Header from '../../components/Layout/Header';
import Input from '../../components/UI/Input';
import Select from '../../components/UI/Select';
import Button from '../../components/UI/Button';
import StatusBadge from '../../components/UI/StatusBadge';
import { agendamentoService } from '../../services/agendamentoService';
import { Agendamento } from '../../types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const AgendamentosList: React.FC = () => {
  const navigate = useNavigate();
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const statusOptions = [
    { value: '', label: 'Todos os status' },
    { value: 'pendente', label: 'Pendente' },
    { value: 'agendado', label: 'Agendado' },
    { value: 'concluido', label: 'Concluído' },
    { value: 'cancelado', label: 'Cancelado' }
  ];

  // Buscar agendamentos do backend
  useEffect(() => {
    fetchAgendamentos();
  }, []);



  const fetchAgendamentos = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await agendamentoService.list();
      console.log('Agendamentos carregados:', data);
      setAgendamentos(data);
    } catch (err) {
      setError('Erro ao carregar agendamentos');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredAgendamentos = useMemo(() => {
    let filtered = [...agendamentos];

    // Filter by search term (name)
    if (searchTerm) {
      filtered = filtered.filter(agendamento =>
        agendamento.nomeCompleto.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by date
    if (dateFilter) {
      filtered = filtered.filter(agendamento => {
        // Converte a data do agendamento para o formato YYYY-MM-DD considerando timezone local
        const agendamentoDate = new Date(agendamento.dataSugerida);
        const year = agendamentoDate.getFullYear();
        const month = String(agendamentoDate.getMonth() + 1).padStart(2, '0');
        const day = String(agendamentoDate.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        return formattedDate === dateFilter;
      });
    }

    // Filter by status
    if (statusFilter) {
      filtered = filtered.filter(agendamento =>
        agendamento.status === statusFilter
      );
    }

    // Sort by date (nearest first)
    filtered.sort((a, b) => new Date(a.dataSugerida).getTime() - new Date(b.dataSugerida).getTime());

    return filtered;
  }, [agendamentos, searchTerm, dateFilter, statusFilter]);

  const handleViewDetails = (agendamento: Agendamento) => {
    navigate(`/admin/agendamentos/${agendamento.id}`, { state: { agendamento } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Agendamentos" showAuthInfo />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="bg-white shadow-sm rounded-lg border border-gray-200">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Gerenciar agendamentos de coleta de recicláveis
            </h2>
          </div>

          {/* Filters */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  label=""
                  type="text"
                  placeholder="Pesquisar por nome do cidadão"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="relative">
                <Input
                  label=""
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  placeholder="Filtrar por data"
                />
                {dateFilter && (
                  <button
                    onClick={() => setDateFilter('')}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    title="Limpar filtro de data"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <Select
                label=""
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={statusOptions}
                placeholder="Filtrar por status"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nome do Cidadão
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Data da Coleta
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipos de Materiais
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center">
                      <div className="text-gray-500">Carregando agendamentos...</div>
                    </td>
                  </tr>
                ) : filteredAgendamentos.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center">
                      <div className="text-gray-500">Nenhum agendamento encontrado</div>
                    </td>
                  </tr>
                ) : (
                  filteredAgendamentos.map((agendamento) => (
                  <tr key={agendamento.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {agendamento.nomeCompleto}
                      </div>
                      <div className="text-sm text-gray-500">
                        {agendamento.protocolo}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">
                          {format(new Date(agendamento.dataSugerida), 'dd/MM/yyyy', { locale: ptBR })}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {agendamento.materiais?.map(m => m.nome).join(', ') || 'Não especificado'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={agendamento.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewDetails(agendamento)}
                        className="flex items-center space-x-1"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Ver Detalhes</span>
                      </Button>
                    </td>
                  </tr>
                )))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredAgendamentos.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500">
                <Filter className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Nenhum agendamento encontrado
                </h3>
                <p className="text-gray-600">
                  Tente ajustar os filtros para encontrar o que procura.
                </p>
              </div>
            </div>
          )}

          {/* Results Count */}
          {filteredAgendamentos.length > 0 && (
            <div className="px-6 py-3 border-t border-gray-200 text-sm text-gray-700">
              Mostrando {filteredAgendamentos.length} agendamento(s)
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgendamentosList;