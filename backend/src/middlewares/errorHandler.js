const AppError = require('../errors/AppError');

/**
 * Classe de middleware para tratamento de erros
 */
class ErrorHandler {
  /**
   * Middleware de tratamento de erros
   */
  static handle(err, req, res, next) {
    let statusCode = 500;
    let message = 'Erro interno do servidor';

    if (err instanceof AppError) {
      statusCode = err.statusCode;
      message = err.message;
    } else if (err.name === 'ValidationError') {
      statusCode = 400;
      message = 'Dados inválidos';
    } else if (err.name === 'UnauthorizedError') {
      statusCode = 401;
      message = 'Não autorizado';
    }

    console.error(`Error ${statusCode}: ${message}`, err);

    res.status(statusCode).json({
      error: message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
  }
}

module.exports = ErrorHandler;