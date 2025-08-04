const bcrypt = require('bcrypt');
const { AppDataSource } = require('../../config/database');
const { User } = require('../../models/User');

/**
 * Seed para criar usuário administrador
 */
class AdminUserSeed {
  async run() {
    try {
      await AppDataSource.initialize();

      const userRepository = AppDataSource.getRepository(User);

      // Verifica se já existe um usuário admin
      const existingAdmin = await userRepository.findOne({
        where: { email: 'admin@coletareciclaveis.com' }
      });

      if (existingAdmin) {
        console.log('✅ Usuário admin já existe');
        return;
      }

      // Cria o usuário admin
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      const adminUser = userRepository.create({
        email: 'admin@coletareciclaveis.com',
        senha: hashedPassword,
        nome: 'Administrador',
        ativo: true
      });

      await userRepository.save(adminUser);

      console.log('✅ Usuário admin criado com sucesso!');
      console.log('📧 Email: admin@coletareciclaveis.com');
      console.log('🔑 Senha: admin123');
    } catch (error) {
      console.error('❌ Erro ao criar usuário admin:', error);
    } finally {
      await AppDataSource.destroy();
    }
  }
}

// Executa o seed se o arquivo for executado diretamente
if (require.main === module) {
  const seed = new AdminUserSeed();
  seed.run();
}

module.exports = AdminUserSeed;