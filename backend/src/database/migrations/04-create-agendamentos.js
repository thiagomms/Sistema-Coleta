/**
 * Migration para criar tabela de agendamentos
 */
class CreateAgendamentos {
  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TYPE status_agendamento AS ENUM ('pendente', 'agendado', 'concluido', 'cancelado');
    `);

    await queryRunner.query(`
      CREATE TABLE agendamentos (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        protocolo VARCHAR(255) UNIQUE NOT NULL,
        nome_completo VARCHAR(255) NOT NULL,
        rua_endereco VARCHAR(255) NOT NULL,
        numero_endereco VARCHAR(255) NOT NULL,
        bairro_endereco VARCHAR(255) NOT NULL,
        cidade_endereco VARCHAR(255) NOT NULL,
        telefone VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        data_sugerida DATE NOT NULL,
        status status_agendamento DEFAULT 'pendente',
        observacoes TEXT,
        data_ultima_atualizacao_status TIMESTAMP,
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await queryRunner.query(`
      CREATE TRIGGER update_agendamentos_timestamp
      BEFORE UPDATE ON agendamentos
      FOR EACH ROW
      EXECUTE FUNCTION update_timestamp();
    `);
  }

  async down(queryRunner) {
    await queryRunner.query(`DROP TABLE agendamentos;`);
    await queryRunner.query(`DROP TYPE status_agendamento;`);
  }
}

module.exports = CreateAgendamentos;