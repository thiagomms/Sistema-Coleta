const { AppDataSource } = require('../config/database');
const { User } = require('../models/User');

/**
 * Repositório para operações com usuários
 */
class UserRepository {
  constructor() {
    this.repository = AppDataSource.getRepository(User);
  }

  /**
   * Busca usuário por email
   * @param {string} email 
   * @returns {Promise<User|null>}
   */
  async findByEmail(email) {
    return await this.repository.findOne({ where: { email } });
  }

  /**
   * Busca usuário por ID
   * @param {string} id 
   * @returns {Promise<User|null>}
   */
  async findById(id) {
    return await this.repository.findOne({ where: { id } });
  }

  /**
   * Cria um novo usuário
   * @param {Object} userData 
   * @returns {Promise<User>}
   */
  async create(userData) {
    const user = this.repository.create(userData);
    return await this.repository.save(user);
  }

  /**
   * Salva um usuário
   * @param {User} user 
   * @returns {Promise<User>}
   */
  async save(user) {
    return await this.repository.save(user);
  }
}

module.exports = UserRepository;