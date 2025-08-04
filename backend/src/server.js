const app = require('./app');
const { databaseConfig } = require('./config/database');

/**
 * Classe do servidor
 */
class Server {
  constructor() {
    this.port = process.env.PORT || 3333;
  }

  /**
   * Inicia o servidor
   */
  async start() {
    try {
      // Inicializar banco de dados
      await databaseConfig.initialize();

      // Iniciar servidor
      app.listen(this.port, () => {
        console.log(`🚀 Servidor rodando na porta ${this.port}`);
        console.log(`📍 URL: http://localhost:${this.port}`);
        console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
      });
    } catch (error) {
      console.error('❌ Erro ao iniciar servidor:', error);
      process.exit(1);
    }
  }
}

// Iniciar servidor
const server = new Server();
server.start();