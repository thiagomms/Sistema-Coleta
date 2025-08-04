const { getDataSource } = require('../../database/dataSource');
const { Agendamento } = require('../../models/Agendamento');
const { Material } = require('../../models/Material');
const { generateProtocol } = require('../../utils/generateProtocol');

async function seedAgendamentos() {
  const dataSource = await getDataSource();
  const agendamentoRepository = dataSource.getRepository(Agendamento);
  const materialRepository = dataSource.getRepository(Material);

  try {
    // Verificar se já existem agendamentos
    const existingAgendamentos = await agendamentoRepository.count();
    if (existingAgendamentos > 0) {
      console.log('✅ Agendamentos já existem no banco de dados');
      return;
    }

    // Buscar materiais existentes
    const materiais = await materialRepository.find();
    if (materiais.length === 0) {
      console.log('❌ Nenhum material encontrado. Execute o seed de materiais primeiro.');
      process.exit(1);
    }

    // Criar agendamentos de exemplo
    const agendamentos = [
      {
        protocolo: generateProtocol(),
        nomeCompleto: 'João Silva',
        rua: 'Rua das Flores',
        numero: '123',
        bairro: 'Centro',
        cidade: 'São Paulo',
        telefone: '(11) 98765-4321',
        email: 'joao.silva@email.com',
        dataSugerida: new Date('2025-08-10'),
        status: 'pendente',
        materiais: [materiais[0], materiais[1]] // Papel e Plástico
      },
      {
        protocolo: generateProtocol(),
        nomeCompleto: 'Maria Santos',
        rua: 'Avenida Principal',
        numero: '456',
        bairro: 'Jardim América',
        cidade: 'São Paulo',
        telefone: '(11) 91234-5678',
        email: 'maria.santos@email.com',
        dataSugerida: new Date('2025-08-10'),
        status: 'agendado',
        materiais: [materiais[1], materiais[2], materiais[3]] // Plástico, Vidro e Metal
      },
      {
        protocolo: generateProtocol(),
        nomeCompleto: 'Pedro Oliveira',
        rua: 'Rua São José',
        numero: '789',
        bairro: 'Vila Nova',
        cidade: 'São Paulo',
        telefone: '(11) 95555-1234',
        dataSugerida: new Date('2025-01-20'),
        status: 'concluido',
        observacoes: 'Coleta realizada com sucesso. Materiais em bom estado.',
        materiais: materiais // Todos os materiais
      },
      {
        protocolo: generateProtocol(),
        nomeCompleto: 'Ana Costa',
        rua: 'Rua do Comércio',
        numero: '321',
        bairro: 'Industrial',
        cidade: 'São Paulo',
        telefone: '(11) 93333-4444',
        email: 'ana.costa@email.com',
        dataSugerida: new Date('2025-02-05'),
        status: 'cancelado',
        observacoes: 'Morador não estava presente no horário agendado.',
        materiais: [materiais[0]] // Apenas Papel
      }
    ];

    // Inserir agendamentos
    for (const agendamentoData of agendamentos) {
      const agendamento = agendamentoRepository.create(agendamentoData);
      await agendamentoRepository.save(agendamento);
      console.log(`✅ Agendamento criado: ${agendamento.nomeCompleto} - ${agendamento.protocolo}`);
    }

    console.log('\n✅ Seed de agendamentos concluído com sucesso!');
    console.log(`📋 ${agendamentos.length} agendamentos foram criados.`);
  } catch (error) {
    console.error('❌ Erro ao executar seed de agendamentos:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
}

// Executar se chamado diretamente
if (require.main === module) {
  seedAgendamentos();
}

module.exports = { seedAgendamentos };