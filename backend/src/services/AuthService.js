const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserRepository = require('../repositories/UserRepository');
const authConfig = require('../config/auth');
const AppError = require('../errors/AppError');

/**
 * Serviço de autenticação
 */
class AuthService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * Realiza login do usuário
   * @param {Object} loginData 
   * @returns {Promise<Object>}
   */
  async login(loginData) {
    const { email, senha } = loginData;

    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new AppError('Email ou senha inválidos', 401);
    }

    const isPasswordValid = await bcrypt.compare(senha, user.senha);

    if (!isPasswordValid) {
      throw new AppError('Email ou senha inválidos', 401);
    }

    if (!user.ativo) {
      throw new AppError('Usuário inativo', 401);
    }

    const payload = {
      userId: user.id,
      email: user.email
    };

    const token = jwt.sign(payload, authConfig.secret, {
      expiresIn: authConfig.expiresIn
    });

    // Remove senha do retorno
    delete user.senha;

    return {
      user,
      token
    };
  }

  /**
   * Valida se o usuário existe e está ativo
   * @param {string} userId 
   * @returns {Promise<boolean>}
   */
  async validateUser(userId) {
    const user = await this.userRepository.findById(userId);
    return user !== null && user.ativo;
  }
}

module.exports = AuthService;