const { EntitySchema } = require('typeorm');

/**
 * Classe Material - Representa um tipo de material reciclável
 */
class Material {
  constructor() {
    this.id = undefined;
    this.nome = '';
    this.descricao = '';
    this.categoria = 'outros';
    this.ativo = true;
    this.criadoEm = new Date();
    this.atualizadoEm = new Date();
  }
}

// Schema do TypeORM para a classe Material
const MaterialSchema = new EntitySchema({
  name: 'Material',
  target: Material,
  tableName: 'materiais',
  columns: {
    id: {
      primary: true,
      type: 'uuid',
      generated: 'uuid'
    },
    nome: {
      type: 'varchar',
      unique: true
    },
    descricao: {
      type: 'varchar',
      nullable: true
    },
    categoria: {
      type: 'enum',
      enum: ['organico', 'seco', 'eletronico', 'outros'],
      default: 'outros'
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
  },
  relations: {
    agendamentos: {
      type: 'many-to-many',
      target: 'Agendamento',
      inverseSide: 'materiais'
    }
  }
});

module.exports = { Material, MaterialSchema };