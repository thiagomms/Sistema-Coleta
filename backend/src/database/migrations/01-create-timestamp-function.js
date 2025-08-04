/**
 * Migration para criar função de atualização de timestamp
 */
class CreateTimestampFunction {
  async up(queryRunner) {
    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION update_timestamp()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.atualizado_em = CURRENT_TIMESTAMP;
        RETURN NEW;
      END;
      $$ language 'plpgsql';
    `);
  }

  async down(queryRunner) {
    await queryRunner.query(`DROP FUNCTION IF EXISTS update_timestamp();`);
  }
}

module.exports = CreateTimestampFunction;