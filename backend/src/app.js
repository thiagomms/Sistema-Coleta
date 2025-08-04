require('reflect-metadata');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Importar rotas
const authRoutes = require('./routes/authRoutes');
const materialRoutes = require('./routes/materialRoutes');
const agendamentoRoutes = require('./routes/agendamentoRoutes');

// Importar middlewares
const ErrorHandler = require('./middlewares/errorHandler');

/**
 * Classe principal da aplicação
 */
class App {
  constructor() {
    this.app = express();
    this.setupMiddlewares();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  /**
   * Configura os middlewares da aplicação
   */
  setupMiddlewares() {
    // Middlewares de segurança
    this.app.use(helmet());

    // CORS
    this.app.use(cors({
      origin: process.env.FRONTEND_URL || 'http://localhost:5173',
      credentials: true
    }));

    // Rate limiting
    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 100 // limite de 100 requisições por IP
    });
    this.app.use('/api/', limiter);

    // Body parser
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  /**
   * Configura as rotas da aplicação
   */
  setupRoutes() {
    // Rotas
    this.app.use('/api/auth', authRoutes);
    this.app.use('/api/materiais', materialRoutes);
    this.app.use('/api/agendamentos', agendamentoRoutes);

    // Health check
    this.app.get('/api/health', (req, res) => {
      res.status(200).json({ 
        status: 'OK', 
        timestamp: new Date().toISOString() 
      });
    });

    // 404 handler
    this.app.use((req, res) => {
      res.status(404).json({ error: 'Rota não encontrada' });
    });
  }

  /**
   * Configura o tratamento de erros
   */
  setupErrorHandling() {
    // Error handler (deve ser o último middleware)
    this.app.use(ErrorHandler.handle);
  }

  /**
   * Retorna a instância do Express
   */
  getApp() {
    return this.app;
  }
}

module.exports = new App().getApp();