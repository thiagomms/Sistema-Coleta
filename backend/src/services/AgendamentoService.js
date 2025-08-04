const AgendamentoRepository = require('../repositories/AgendamentoRepository');
const MaterialRepository = require('../repositories/MaterialRepository');
const AppError = require('../errors/AppError');
const ProtocolGenerator = require('../utils/generateProtocol');
const Validators = require('../utils/validators');

/**
 * Serviço de gerenciamento de agendamentos
 */
class AgendamentoService {
  constructor() {
    this.agendamentoRepository = new AgendamentoRepository();
    this.materialRepository = new MaterialRepository();
  }

  /**
   * Cria um novo agendamento
   * @param {Object} agendamentoData 
   * @returns {Promise<Agendamento>}
   */
  async create(agendamentoData) {
    // Validação da data sugerida (pelo menos 2 dias úteis)
    if (!Validators.isValidScheduleDate(new Date(agendamentoData.dataSugerida))) {
      throw new AppError('A data sugerida deve ser pelo menos 2 dias úteis após hoje', 400);
    }

    // Validação dos materiais
    if (!agendamentoData.tiposMateriais || agendamentoData.tiposMateriais.length === 0) {
      throw new AppError('Pelo menos um tipo de material deve ser selecionado', 400);
    }

    // Busca os materiais selecionados
    const materiais = await this.materialRepository.findByIds(agendamentoData.tiposMateriais);
    
    if (materiais.length !== agendamentoData.tiposMateriais.length) {
      throw new AppError('Um ou mais materiais selecionados são inválidos', 400);
    }

    // Gera protocolo único
    const protocolo = ProtocolGenerator.generate();

    // Cria o agendamento
    const agendamento = await this.agendamentoRepository.create({
      protocolo,
      nomeCompleto: agendamentoData.nomeCompleto,
      ruaEndereco: agendamentoData.endereco.rua,
      numeroEndereco: agendamentoData.endereco.numero,
      bairroEndereco: agendamentoData.endereco.bairro,
      cidadeEndereco: agendamentoData.endereco.cidade,
      telefone: agendamentoData.telefone,
      email: agendamentoData.email,
      dataSugerida: new Date(agendamentoData.dataSugerida),
      status: 'pendente',
      materiais
    });

    return agendamento;
  }

  /**
   * Lista todos os agendamentos com filtros
   * @param {Object} filters 
   * @returns {Promise<Agendamento[]>}
   */
  async listAll(filters = {}) {
    return await this.agendamentoRepository.findAll(filters);
  }

  /**
   * Busca agendamento por ID
   * @param {string} id 
   * @returns {Promise<Agendamento>}
   */
  async getById(id) {
    const agendamento = await this.agendamentoRepository.findById(id);
    
    if (!agendamento) {
      throw new AppError('Agendamento não encontrado', 404);
    }

    return agendamento;
  }

  /**
   * Busca agendamento por protocolo
   * @param {string} protocolo 
   * @returns {Promise<Agendamento>}
   */
  async getByProtocolo(protocolo) {
    const agendamento = await this.agendamentoRepository.findByProtocolo(protocolo);
    
    if (!agendamento) {
      throw new AppError('Agendamento não encontrado', 404);
    }

    return agendamento;
  }

  /**
   * Atualiza status do agendamento
   * @param {string} id 
   * @param {Object} updateData 
   * @returns {Promise<Agendamento>}
   */
  async updateStatus(id, updateData) {
    const agendamento = await this.agendamentoRepository.findById(id);
    
    if (!agendamento) {
      throw new AppError('Agendamento não encontrado', 404);
    }

    // Validação de observações obrigatórias para status concluído ou cancelado
    if (
      (updateData.status === 'concluido' || updateData.status === 'cancelado') &&
      !updateData.observacoes
    ) {
      throw new AppError('Observações são obrigatórias para status concluído ou cancelado', 400);
    }

    const updatedAgendamento = await this.agendamentoRepository.updateStatus(
      id,
      updateData.status,
      updateData.observacoes
    );

    if (!updatedAgendamento) {
      throw new AppError('Erro ao atualizar status do agendamento', 500);
    }

    return updatedAgendamento;
  }
}

module.exports = AgendamentoService;