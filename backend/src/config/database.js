require('reflect-metadata');
const { DataSource } = require('typeorm');
const { UserSchema } = require('../models/User');
const { MaterialSchema } = require('../models/Material');
const { AgendamentoSchema } = require('../models/Agendamento');
require('dotenv').config();

/**
 * Classe de configuração do banco de dados
 */
class DatabaseConfig {
  constructor() {
    this.AppDataSource = new DataSource({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'coleta_reciclaveis',
      synchronize: false,
      logging: process.env.NODE_ENV === 'development',
      entities: [UserSchema, MaterialSchema, AgendamentoSchema],
      migrations: ['src/database/migrations/*.js'],
      subscribers: []
    });
  }

  /**
   * Inicializa a conexão com o banco de dados
   */
  async initialize() {
    try {
      await this.AppDataSource.initialize();
      console.log('✅ Conexão com o banco de dados estabelecida com sucesso!');
      return this.AppDataSource;
    } catch (error) {
      console.error('❌ Erro ao conectar com o banco de dados:', error);
      process.exit(1);
    }
  }

  /**
   * Retorna a instância do DataSource
   */
  getDataSource() {
    return this.AppDataSource;
  }
}

// Exporta uma instância única
const databaseConfig = new DatabaseConfig();

module.exports = {
  databaseConfig,
  AppDataSource: databaseConfig.getDataSource()
};