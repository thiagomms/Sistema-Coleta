const AgendamentoService = require('../../../src/services/AgendamentoService');
const AppError = require('../../../src/errors/AppError');

// Mock dos repositórios
jest.mock('../../../src/repositories/AgendamentoRepository');
jest.mock('../../../src/repositories/MaterialRepository');

describe('AgendamentoService', () => {
  let agendamentoService;
  let mockAgendamentoRepository;
  let mockMaterialRepository;

  beforeEach(() => {
    // Limpa todos os mocks
    jest.clearAllMocks();
    
    // Cria instância do service
    agendamentoService = new AgendamentoService();
    
    // Pega as instâncias mockadas
    mockAgendamentoRepository = agendamentoService.agendamentoRepository;
    mockMaterialRepository = agendamentoService.materialRepository;
  });

  describe('create', () => {
    const validAgendamentoData = {
      nomeCompleto: 'João Silva',
      endereco: {
        rua: 'Rua Teste',
        numero: '123',
        bairro: 'Centro',
        cidade: 'São Paulo'
      },
      tiposMateriais: ['mat1', 'mat2'],
      dataSugerida: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 dias no futuro
      telefone: '11999999999',
      email: 'joao@exemplo.com'
    };

    it('deve criar um agendamento com sucesso', async () => {
      // Mocks
      mockMaterialRepository.findByIds = jest.fn().mockResolvedValue([
        { id: 'mat1', nome: 'Papel' },
        { id: 'mat2', nome: 'Plástico' }
      ]);

      mockAgendamentoRepository.create = jest.fn().mockResolvedValue({
        id: 'agend1',
        protocolo: '2024-01-ABC123',
        ...validAgendamentoData,
        status: 'pendente'
      });

      // Execução
      const result = await agendamentoService.create(validAgendamentoData);

      // Verificações
      expect(result.protocolo).toBeDefined();
      expect(mockAgendamentoRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'pendente'
        })
      );
    });

    it('deve lançar erro se nenhum material for selecionado', async () => {
      const invalidData = {
        ...validAgendamentoData,
        tiposMateriais: []
      };

      await expect(
        agendamentoService.create(invalidData)
      ).rejects.toThrow(new AppError('Pelo menos um tipo de material deve ser selecionado', 400));
    });

    it('deve lançar erro se algum material for inválido', async () => {
      // Retorna apenas 1 material quando foram solicitados 2
      mockMaterialRepository.findByIds = jest.fn().mockResolvedValue([
        { id: 'mat1', nome: 'Papel' }
      ]);

      await expect(
        agendamentoService.create(validAgendamentoData)
      ).rejects.toThrow(new AppError('Um ou mais materiais selecionados são inválidos', 400));
    });
  });

  describe('updateStatus', () => {
    it('deve atualizar status com sucesso', async () => {
      const agendamento = {
        id: 'agend1',
        status: 'pendente'
      };

      mockAgendamentoRepository.findById = jest.fn().mockResolvedValue(agendamento);
      mockAgendamentoRepository.updateStatus = jest.fn().mockResolvedValue({
        ...agendamento,
        status: 'agendado'
      });

      const result = await agendamentoService.updateStatus('agend1', {
        status: 'agendado'
      });

      expect(result.status).toBe('agendado');
    });

    it('deve exigir observações para status concluído', async () => {
      const agendamento = {
        id: 'agend1',
        status: 'agendado'
      };

      mockAgendamentoRepository.findById = jest.fn().mockResolvedValue(agendamento);

      await expect(
        agendamentoService.updateStatus('agend1', {
          status: 'concluido'
        })
      ).rejects.toThrow(new AppError('Observações são obrigatórias para status concluído ou cancelado', 400));
    });

    it('deve lançar erro se agendamento não existir', async () => {
      mockAgendamentoRepository.findById = jest.fn().mockResolvedValue(null);

      await expect(
        agendamentoService.updateStatus('inexistente', {
          status: 'agendado'
        })
      ).rejects.toThrow(new AppError('Agendamento não encontrado', 404));
    });
  });
});