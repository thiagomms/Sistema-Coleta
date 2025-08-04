const { validationResult } = require('express-validator');

/**
 * Classe de middleware para validação
 */
class ValidationMiddleware {
  /**
   * Verifica se há erros de validação e retorna resposta apropriada
   */
  static handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Dados inválidos',
        details: errors.array() 
      });
    }
    
    next();
  }
}

module.exports = ValidationMiddleware;