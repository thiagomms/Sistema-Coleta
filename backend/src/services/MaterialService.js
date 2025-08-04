const MaterialRepository = require('../repositories/MaterialRepository');
const AppError = require('../errors/AppError');

/**
 * Serviço de gerenciamento de materiais
 */
class MaterialService {
  constructor() {
    this.materialRepository = new MaterialRepository();
  }

  /**
   * Lista todos os materiais
   * @returns {Promise<Material[]>}
   */
  async listAll() {
    return await this.materialRepository.findAll();
  }

  /**
   * Busca material por ID
   * @param {string} id 
   * @returns {Promise<Material>}
   */
  async getById(id) {
    const material = await this.materialRepository.findById(id);
    
    if (!material) {
      throw new AppError('Material não encontrado', 404);
    }

    return material;
  }

  /**
   * Cria um novo material
   * @param {Object} materialData 
   * @returns {Promise<Material>}
   */
  async create(materialData) {
    // Verifica se já existe material com o mesmo nome
    const existingMaterial = await this.materialRepository.findByName(materialData.nome);
    
    if (existingMaterial) {
      throw new AppError('Já existe um material com este nome', 400);
    }

    return await this.materialRepository.create(materialData);
  }

  /**
   * Atualiza um material
   * @param {string} id 
   * @param {Object} materialData 
   * @returns {Promise<Material>}
   */
  async update(id, materialData) {
    const material = await this.materialRepository.findById(id);
    
    if (!material) {
      throw new AppError('Material não encontrado', 404);
    }

    // Se está atualizando o nome, verifica se já existe outro com o mesmo nome
    if (materialData.nome && materialData.nome !== material.nome) {
      const existingMaterial = await this.materialRepository.findByName(materialData.nome);
      
      if (existingMaterial) {
        throw new AppError('Já existe um material com este nome', 400);
      }
    }

    const updatedMaterial = await this.materialRepository.update(id, materialData);
    
    if (!updatedMaterial) {
      throw new AppError('Erro ao atualizar material', 500);
    }

    return updatedMaterial;
  }

  /**
   * Remove um material
   * @param {string} id 
   * @returns {Promise<void>}
   */
  async delete(id) {
    const material = await this.materialRepository.findById(id);
    
    if (!material) {
      throw new AppError('Material não encontrado', 404);
    }

    const deleted = await this.materialRepository.delete(id);
    
    if (!deleted) {
      throw new AppError('Erro ao deletar material', 500);
    }
  }
}

module.exports = MaterialService;