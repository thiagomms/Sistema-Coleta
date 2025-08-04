/**
 * Migration para criar tabela de relacionamento agendamento-materiais
 */
class CreateAgendamentoMateriais {
  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TABLE agendamento_materiais (
        agendamento_id UUID NOT NULL,
        material_id UUID NOT NULL,
        PRIMARY KEY (agendamento_id, material_id),
        CONSTRAINT fk_agendamento
          FOREIGN KEY(agendamento_id) 
          REFERENCES agendamentos(id)
          ON DELETE CASCADE,
        CONSTRAINT fk_material
          FOREIGN KEY(material_id) 
          REFERENCES materiais(id)
          ON DELETE CASCADE
      );
    `);

    await queryRunner.query(`
      CREATE INDEX idx_agendamento_materiais_agendamento 
      ON agendamento_materiais(agendamento_id);
    `);

    await queryRunner.query(`
      CREATE INDEX idx_agendamento_materiais_material 
      ON agendamento_materiais(material_id);
    `);
  }

  async down(queryRunner) {
    await queryRunner.query(`DROP TABLE agendamento_materiais;`);
  }
}

module.exports = CreateAgendamentoMateriais;