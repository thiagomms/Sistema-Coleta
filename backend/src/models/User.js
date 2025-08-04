const { EntitySchema } = require('typeorm');

/**
 * Classe User - Representa um usuário do sistema
 */
class User {
  constructor() {
    this.id = undefined;
    this.email = '';
    this.senha = '';
    this.nome = '';
    this.ativo = true;
    this.criadoEm = new Date();
    this.atualizadoEm = new Date();
  }
}

// Schema do TypeORM para a classe User
const UserSchema = new EntitySchema({
  name: 'User',
  target: User,
  tableName: 'users',
  columns: {
    id: {
      primary: true,
      type: 'uuid',
      generated: 'uuid'
    },
    email: {
      type: 'varchar',
      unique: true
    },
    senha: {
      type: 'varchar'
    },
    nome: {
      type: 'varchar'
    },
    ativo: {
      type: 'boolean',
      default: true
    },
    criadoEm: {
      name: 'criado_em',
      type: 'timestamp',
      createDate: true
    },
    atualizadoEm: {
      name: 'atualizado_em',
      type: 'timestamp',
      updateDate: true
    }
  }
});

module.exports = { User, UserSchema };