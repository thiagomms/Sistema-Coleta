const MaterialService = require('../services/MaterialService');

/**
 * Controller de materiais
 */
class MaterialController {
  constructor() {
    this.materialService = new MaterialService();
  }

  /**
   * Lista todos os materiais
   */
  async listAll(req, res, next) {
    try {
      const materiais = await this.materialService.listAll();
      return res.status(200).json(materiais);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Busca material por ID
   */
  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const material = await this.materialService.getById(id);
      return res.status(200).json(material);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Cria novo material
   */
  async create(req, res, next) {
    try {
      const materialData = req.body;
      const material = await this.materialService.create(materialData);
      return res.status(201).json({
        message: 'Material criado com sucesso',
        material
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Atualiza material
   */
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const materialData = req.body;
      const material = await this.materialService.update(id, materialData);
      return res.status(200).json({
        message: 'Material atualizado com sucesso',
        material
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Remove material
   */
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await this.materialService.delete(id);
      return res.status(200).json({
        message: 'Material deletado com sucesso'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = MaterialController;