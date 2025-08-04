/**
 * Migration para criar tabela de materiais
 */
class CreateMateriais {
  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TYPE categoria_material AS ENUM ('organico', 'seco', 'eletronico', 'outros');
    `);

    await queryRunner.query(`
      CREATE TABLE materiais (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        nome VARCHAR(255) UNIQUE NOT NULL,
        descricao VARCHAR(255),
        categoria categoria_material DEFAULT 'outros',
        ativo BOOLEAN DEFAULT true,
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await queryRunner.query(`
      CREATE TRIGGER update_materiais_timestamp
      BEFORE UPDATE ON materiais
      FOR EACH ROW
      EXECUTE FUNCTION update_timestamp();
    `);
  }

  async down(queryRunner) {
    await queryRunner.query(`DROP TABLE materiais;`);
    await queryRunner.query(`DROP TYPE categoria_material;`);
  }
}

module.exports = CreateMateriais;