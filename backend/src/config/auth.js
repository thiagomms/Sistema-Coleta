require('dotenv').config();

/**
 * Classe de configuração de autenticação
 */
class AuthConfig {
  constructor() {
    this.secret = process.env.JWT_SECRET || 'default_secret_change_in_production';
    this.expiresIn = process.env.JWT_EXPIRES_IN || '8h';
  }
}

module.exports = new AuthConfig();