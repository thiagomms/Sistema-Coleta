const { AppDataSource } = require('../config/database');
const { Agendamento } = require('../models/Agendamento');

/**
 * Repositório para operações com agendamentos
 */
class AgendamentoRepository {
  constructor() {
    this.repository = AppDataSource.getRepository(Agendamento);
  }

  /**
   * Cria um novo agendamento
   * @param {Object} agendamentoData 
   * @returns {Promise<Agendamento>}
   */
  async create(agendamentoData) {
    const agendamento = this.repository.create(agendamentoData);
    return await this.repository.save(agendamento);
  }

  /**
   * Busca agendamento por ID
   * @param {string} id 
   * @returns {Promise<Agendamento|null>}
   */
  async findById(id) {
    return await this.repository.findOne({
      where: { id },
      relations: ['materiais']
    });
  }

  /**
   * Busca agendamento por protocolo
   * @param {string} protocolo 
   * @returns {Promise<Agendamento|null>}
   */
  async findByProtocolo(protocolo) {
    return await this.repository.findOne({
      where: { protocolo },
      relations: ['materiais']
    });
  }

  /**
   * Busca todos os agendamentos com filtros
   * @param {Object} filters 
   * @returns {Promise<Agendamento[]>}
   */
  async findAll(filters = {}) {
    const queryBuilder = this.repository.createQueryBuilder('agendamento')
      .leftJoinAndSelect('agendamento.materiais', 'material');

    if (filters.dataInicio) {
      queryBuilder.andWhere('agendamento.dataSugerida >= :dataInicio', { 
        dataInicio: filters.dataInicio 
      });
    }

    if (filters.dataFim) {
      queryBuilder.andWhere('agendamento.dataSugerida <= :dataFim', { 
        dataFim: filters.dataFim 
      });
    }

    if (filters.status) {
      queryBuilder.andWhere('agendamento.status = :status', { 
        status: filters.status 
      });
    }

    queryBuilder.orderBy('agendamento.dataSugerida', 'ASC');

    return await queryBuilder.getMany();
  }

  /**
   * Atualiza um agendamento
   * @param {string} id 
   * @param {Object} agendamentoData 
   * @returns {Promise<Agendamento|null>}
   */
  async update(id, agendamentoData) {
    await this.repository.update(id, agendamentoData);
    return await this.findById(id);
  }

  /**
   * Atualiza status do agendamento
   * @param {string} id 
   * @param {string} status 
   * @param {string} observacoes 
   * @returns {Promise<Agendamento|null>}
   */
  async updateStatus(id, status, observacoes) {
    await this.repository.update(id, {
      status,
      observacoes,
      dataUltimaAtualizacaoStatus: new Date()
    });
    return await this.findById(id);
  }
}

module.exports = AgendamentoRepository;