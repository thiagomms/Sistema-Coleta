export interface Agendamento {
  id: string;
  protocolo: string;
  nomeCompleto: string;
  ruaEndereco: string;
  numeroEndereco: string;
  bairroEndereco: string;
  cidadeEndereco: string;
  telefone: string;
  email?: string;
  materiais: Array<{
    id: string;
    nome: string;
  }>;
  dataSugerida: string;
  status: 'pendente' | 'agendado' | 'concluido' | 'cancelado';
  observacoes?: string;
  dataUltimaAtualizacaoStatus?: string;
  criadoEm: string;
  atualizadoEm: string;
  // Campos para compatibilidade com o frontend existente
  endereco?: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
  };
  tiposMaterial?: string[];
}

export interface User {
  id: string;
  email: string;
  nome: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface CreateAgendamentoData {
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
}