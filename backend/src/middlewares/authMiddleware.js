const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');

/**
 * Classe de middleware de autenticação
 */
class AuthMiddleware {
  /**
   * Verifica se o usuário está autenticado
   */
  static async authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    const [, token] = authHeader.split(' ');

    try {
      const decoded = jwt.verify(token, authConfig.secret);
      req.userId = decoded.userId;
      req.userEmail = decoded.email;
      
      return next();
    } catch (error) {
      return res.status(401).json({ error: 'Token inválido' });
    }
  }
}

module.exports = AuthMiddleware;