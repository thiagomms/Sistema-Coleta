const AgendamentoService = require('../services/AgendamentoService');

/**
 * Controller de agendamentos
 */
class AgendamentoController {
  constructor() {
    this.agendamentoService = new AgendamentoService();
  }

  /**
   * Cria novo agendamento
   */
  async create(req, res, next) {
    try {
      const agendamentoData = req.body;
      const agendamento = await this.agendamentoService.create(agendamentoData);
      
      return res.status(201).json({
        message: 'Agendamento criado com sucesso',
        protocolo: agendamento.protocolo,
        agendamento: {
          id: agendamento.id,
          protocolo: agendamento.protocolo,
          nomeCompleto: agendamento.nomeCompleto,
          ruaEndereco: agendamento.ruaEndereco,
          numeroEndereco: agendamento.numeroEndereco,
          bairroEndereco: agendamento.bairroEndereco,
          cidadeEndereco: agendamento.cidadeEndereco,
          telefone: agendamento.telefone,
          email: agendamento.email,
          dataSugerida: agendamento.dataSugerida,
          status: agendamento.status,
          materiais: agendamento.materiais.map(m => ({ id: m.id, nome: m.nome })),
          criadoEm: agendamento.criadoEm,
          atualizadoEm: agendamento.atualizadoEm
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Lista todos os agendamentos
   */
  async listAll(req, res, next) {
    try {
      const { dataInicio, dataFim, status } = req.query;
      
      const filters = {};
      
      if (dataInicio) {
        filters.dataInicio = new Date(dataInicio);
      }
      
      if (dataFim) {
        filters.dataFim = new Date(dataFim);
      }
      
      if (status && ['pendente', 'agendado', 'concluido', 'cancelado'].includes(status)) {
        filters.status = status;
      }

      const agendamentos = await this.agendamentoService.listAll(filters);
      
      return res.status(200).json(agendamentos);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Busca agendamento por ID
   */
  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const agendamento = await this.agendamentoService.getById(id);
      return res.status(200).json(agendamento);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Busca agendamento por protocolo
   */
  async getByProtocolo(req, res, next) {
    try {
      const { protocolo } = req.params;
      const agendamento = await this.agendamentoService.getByProtocolo(protocolo);
      return res.status(200).json(agendamento);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Atualiza status do agendamento
   */
  async updateStatus(req, res, next) {
    try {
      const { id } = req.params;
      const updateData = req.body;
      const agendamento = await this.agendamentoService.updateStatus(id, updateData);
      
      return res.status(200).json({
        message: 'Status atualizado com sucesso',
        agendamento
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AgendamentoController;