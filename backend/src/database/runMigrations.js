const { AppDataSource } = require('../config/database');
const fs = require('fs');
const path = require('path');

/**
 * Classe para executar migrations
 */
class MigrationRunner {
  async run() {
    try {
      await AppDataSource.initialize();
      
      console.log('🔄 Executando migrations...\n');

      // Criar tabela de controle de migrations se não existir
      await AppDataSource.query(`
        CREATE TABLE IF NOT EXISTS migrations (
          id SERIAL PRIMARY KEY,
          filename VARCHAR(255) UNIQUE NOT NULL,
          executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      // Buscar migrations já executadas
      const executedMigrations = await AppDataSource.query(
        'SELECT filename FROM migrations;'
      );
      const executedFiles = executedMigrations.map(m => m.filename);

      // Ler arquivos de migration
      const migrationFiles = fs.readdirSync(path.join(__dirname, 'migrations'))
        .filter(file => file.endsWith('.js'))
        .sort();

      // Executar migrations pendentes
      for (const file of migrationFiles) {
        if (!executedFiles.includes(file)) {
          console.log(`📝 Executando migration: ${file}`);
          
          const MigrationClass = require(`./migrations/${file}`);
          const migration = new MigrationClass();
          
          await migration.up(AppDataSource);
          
          // Registrar migration executada
          await AppDataSource.query(
            'INSERT INTO migrations (filename) VALUES ($1);',
            [file]
          );
          
          console.log(`✅ Migration ${file} executada com sucesso!\n`);
        }
      }

      console.log('✅ Todas as migrations foram executadas!');
    } catch (error) {
      console.error('❌ Erro ao executar migrations:', error);
      process.exit(1);
    } finally {
      await AppDataSource.destroy();
    }
  }
}

// Executar se chamado diretamente
if (require.main === module) {
  const runner = new MigrationRunner();
  runner.run();
}

module.exports = MigrationRunner;