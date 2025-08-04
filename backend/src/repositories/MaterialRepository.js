const { AppDataSource } = require('../config/database');
const { Material } = require('../models/Material');

/**
 * Repositório para operações com materiais
 */
class MaterialRepository {
  constructor() {
    this.repository = AppDataSource.getRepository(Material);
  }

  /**
   * Busca todos os materiais ativos
   * @returns {Promise<Material[]>}
   */
  async findAll() {
    return await this.repository.find({ 
      where: { ativo: true },
      order: { nome: 'ASC' }
    });
  }

  /**
   * Busca material por ID
   * @param {string} id 
   * @returns {Promise<Material|null>}
   */
  async findById(id) {
    return await this.repository.findOne({ where: { id } });
  }

  /**
   * Busca materiais por IDs
   * @param {string[]} ids 
   * @returns {Promise<Material[]>}
   */
  async findByIds(ids) {
    return await this.repository.findByIds(ids);
  }

  /**
   * Busca material por nome
   * @param {string} nome 
   * @returns {Promise<Material|null>}
   */
  async findByName(nome) {
    return await this.repository.findOne({ where: { nome } });
  }

  /**
   * Cria um novo material
   * @param {Object} materialData 
   * @returns {Promise<Material>}
   */
  async create(materialData) {
    const material = this.repository.create(materialData);
    return await this.repository.save(material);
  }

  /**
   * Atualiza um material
   * @param {string} id 
   * @param {Object} materialData 
   * @returns {Promise<Material|null>}
   */
  async update(id, materialData) {
    await this.repository.update(id, materialData);
    return await this.findById(id);
  }

  /**
   * Remove um material (soft delete)
   * @param {string} id 
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    const result = await this.repository.update(id, { ativo: false });
    return result.affected > 0;
  }
}

module.exports = MaterialRepository;