import api from './api';
import { Agendamento } from '../types';

interface CreateAgendamentoData {
  nomeCompleto: string;
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
  };
  tiposMateriais: string[]; // IDs dos materiais
  dataSugerida: string;
  telefone: string;
  email?: string;
}

interface CreateAgendamentoResponse {
  message: string;
  protocolo: string;
  agendamento: {
    id: string;
    protocolo: string;
    nomeCompleto: string;
    dataSugerida: string;
    status: string;
    materiais: string[];
  };
}

export const agendamentoService = {
  async create(data: CreateAgendamentoData): Promise<CreateAgendamentoResponse> {
    const response = await api.post<CreateAgendamentoResponse>('/agendamentos', data);
    return response.data;
  },

  async list(filters?: { dataInicio?: string; dataFim?: string; status?: string }): Promise<Agendamento[]> {
    const params = new URLSearchParams();
    if (filters?.dataInicio) params.append('dataInicio', filters.dataInicio);
    if (filters?.dataFim) params.append('dataFim', filters.dataFim);
    if (filters?.status) params.append('status', filters.status);

    const response = await api.get<Agendamento[]>(`/agendamentos?${params.toString()}`);
    return response.data;
  },

  async getById(id: string): Promise<Agendamento> {
    const response = await api.get<Agendamento>(`/agendamentos/${id}`);
    return response.data;
  },

  async getByProtocolo(protocolo: string): Promise<Agendamento> {
    const response = await api.get<Agendamento>(`/agendamentos/protocolo/${protocolo}`);
    return response.data;
  },

  async updateStatus(id: string, status: string, observacoes?: string): Promise<Agendamento> {
    const response = await api.patch<{ message: string; agendamento: Agendamento }>(
      `/agendamentos/${id}/status`,
      { status, observacoes }
    );
    return response.data.agendamento;
  },
};