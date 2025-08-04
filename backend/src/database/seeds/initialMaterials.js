const { AppDataSource } = require('../../config/database');
const { Material } = require('../../models/Material');

/**
 * Seed para criar materiais iniciais
 */
class InitialMaterialsSeed {
  async run() {
    try {
      await AppDataSource.initialize();

      const materialRepository = AppDataSource.getRepository(Material);

      const materials = [
        {
          nome: 'Papel',
          descricao: 'Papéis limpos, jornais, revistas, caixas de papelão',
          categoria: 'seco'
        },
        {
          nome: 'Plástico',
          descricao: 'Garrafas PET, embalagens plásticas, sacolas',
          categoria: 'seco'
        },
        {
          nome: 'Vidro',
          descricao: 'Garrafas, potes, frascos de vidro',
          categoria: 'seco'
        },
        {
          nome: 'Metal',
          descricao: 'Latas de alumínio, embalagens de metal, tampas',
          categoria: 'seco'
        },
        {
          nome: 'Eletrônicos',
          descricao: 'Computadores, celulares, pilhas, baterias',
          categoria: 'eletronico'
        },
        {
          nome: 'Óleo de Cozinha',
          descricao: 'Óleo de cozinha usado',
          categoria: 'organico'
        }
      ];

      for (const material of materials) {
        const existing = await materialRepository.findOne({
          where: { nome: material.nome }
        });

        if (!existing) {
          const newMaterial = materialRepository.create(material);
          await materialRepository.save(newMaterial);
          console.log(`✅ Material '${material.nome}' criado`);
        } else {
          console.log(`ℹ️  Material '${material.nome}' já existe`);
        }
      }

      console.log('✅ Materiais iniciais criados com sucesso!');
    } catch (error) {
      console.error('❌ Erro ao criar materiais iniciais:', error);
    } finally {
      await AppDataSource.destroy();
    }
  }
}

// Executa o seed se o arquivo for executado diretamente
if (require.main === module) {
  const seed = new InitialMaterialsSeed();
  seed.run();
}

module.exports = InitialMaterialsSeed;