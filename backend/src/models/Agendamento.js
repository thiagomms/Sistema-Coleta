const { EntitySchema } = require('typeorm');

/**
 * Classe Agendamento - Representa um agendamento de coleta
 */
class Agendamento {
  constructor() {
    this.id = undefined;
    this.protocolo = '';
    this.nomeCompleto = '';
    this.ruaEndereco = '';
    this.numeroEndereco = '';
    this.bairroEndereco = '';
    this.cidadeEndereco = '';
    this.telefone = '';
    this.email = '';
    this.dataSugerida = new Date();
    this.status = 'pendente';
    this.observacoes = '';
    this.dataUltimaAtualizacaoStatus = null;
    this.materiais = undefined; // TypeORM não permite inicialização de arrays em relações
    this.criadoEm = new Date();
    this.atualizadoEm = new Date();
  }
}

// Schema do TypeORM para a classe Agendamento
const AgendamentoSchema = new EntitySchema({
  name: 'Agendamento',
  target: Agendamento,
  tableName: 'agendamentos',
  columns: {
    id: {
      primary: true,
      type: 'uuid',
      generated: 'uuid'
    },
    protocolo: {
      type: 'varchar',
      unique: true
    },
    nomeCompleto: {
      name: 'nome_completo',
      type: 'varchar'
    },
    ruaEndereco: {
      name: 'rua_endereco',
      type: 'varchar'
    },
    numeroEndereco: {
      name: 'numero_endereco',
      type: 'varchar'
    },
    bairroEndereco: {
      name: 'bairro_endereco',
      type: 'varchar'
    },
    cidadeEndereco: {
      name: 'cidade_endereco',
      type: 'varchar'
    },
    telefone: {
      type: 'varchar'
    },
    email: {
      type: 'varchar',
      nullable: true
    },
    dataSugerida: {
      name: 'data_sugerida',
      type: 'date'
    },
    status: {
      type: 'enum',
      enum: ['pendente', 'agendado', 'concluido', 'cancelado'],
      default: 'pendente'
    },
    observacoes: {
      type: 'text',
      nullable: true
    },
    dataUltimaAtualizacaoStatus: {
      name: 'data_ultima_atualizacao_status',
      type: 'timestamp',
      nullable: true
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
    materiais: {
      type: 'many-to-many',
      target: 'Material',
      joinTable: {
        name: 'agendamento_materiais',
        joinColumn: {
          name: 'agendamento_id'
        },
        inverseJoinColumn: {
          name: 'material_id'
        }
      }
    }
  }
});

module.exports = { Agendamento, AgendamentoSchema };