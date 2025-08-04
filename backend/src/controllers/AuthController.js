const AuthService = require('../services/AuthService');

/**
 * Controller de autenticação
 */
class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  /**
   * Realiza login
   */
  async login(req, res, next) {
    try {
      const loginData = req.body;
      const result = await this.authService.login(loginData);
      
      return res.status(200).json({
        message: 'Login realizado com sucesso',
        user: result.user,
        token: result.token
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Valida token
   */
  async validateToken(req, res, next) {
    try {
      const userId = req.userId;
      const isValid = await this.authService.validateUser(userId);
      
      if (!isValid) {
        return res.status(401).json({ error: 'Token inválido' });
      }
      
      return res.status(200).json({ valid: true });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;