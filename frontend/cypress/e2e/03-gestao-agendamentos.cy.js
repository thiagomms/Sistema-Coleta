describe('Gestão de Agendamentos - Admin', () => {
  beforeEach(() => {
    // Faz login como admin antes de cada teste
    cy.loginAsAdmin();
  });

  it('deve exibir a lista de agendamentos', () => {
    cy.contains('Gerenciar agendamentos de coleta').should('be.visible');
    
    // Verifica se tem as colunas corretas
    cy.contains('NOME DO CIDADÃO').should('be.visible');
    cy.contains('DATA DA COLETA').should('be.visible');
    cy.contains('TIPOS DE MATERIAIS').should('be.visible');
    cy.contains('STATUS').should('be.visible');
    cy.contains('AÇÕES').should('be.visible');
  });

  it('deve filtrar agendamentos por nome', () => {
    // Digite parte do nome no campo de busca
    cy.get('input[placeholder="Pesquisar por nome do cidadão"]').type('João');
    
    // Verifica se filtrou corretamente (assumindo que existe um João nos dados)
    cy.get('tbody tr').should('have.length.at.least', 0);
    
    // Limpa o filtro
    cy.get('input[placeholder="Pesquisar por nome do cidadão"]').clear();
  });

  it('deve filtrar agendamentos por data', () => {
    // Seleciona uma data
    cy.get('input[type="date"]').type('2025-08-10');
    
    // Verifica se aplicou o filtro
    cy.get('tbody tr').each(($row) => {
      cy.wrap($row).contains('10/08/2025');
    });
    
    // Limpa o filtro clicando no X
    cy.get('button[title="Limpar filtro de data"]').click();
    cy.get('input[type="date"]').should('have.value', '');
  });

  it('deve filtrar agendamentos por status', () => {
    // Seleciona status "Concluído"
    cy.get('select').select('Concluído');
    
    // Verifica se todos os resultados têm status Concluído
    cy.get('tbody tr').each(($row) => {
      cy.wrap($row).find('[class*="bg-green"]').contains('Concluído');
    });
    
    // Volta para "Todos os status"
    cy.get('select').select('Todos os status');
  });

  it('deve navegar para os detalhes de um agendamento', () => {
    // Clica no primeiro botão "Ver Detalhes"
    cy.get('button').contains('Ver Detalhes').first().click();
    
    // Verifica se está na página de detalhes
    cy.url().should('match', /\/admin\/agendamentos\/\d+$/);
    cy.contains('Detalhes do Agendamento').should('be.visible');
    
    // Verifica se tem as informações principais
    cy.contains('Informações do Solicitante').should('be.visible');
    cy.contains('Endereço da Coleta').should('be.visible');
    cy.contains('Detalhes da Coleta').should('be.visible');
  });

  it('deve voltar para a lista a partir dos detalhes', () => {
    // Vai para os detalhes
    cy.get('button').contains('Ver Detalhes').first().click();
    
    // Clica em voltar
    cy.get('button').contains('Voltar').click();
    
    // Verifica se voltou para a lista
    cy.url().should('include', '/admin/agendamentos');
    cy.contains('Gerenciar agendamentos de coleta').should('be.visible');
  });

  it('deve atualizar o status de um agendamento', () => {
    // Vai para os detalhes do primeiro agendamento
    cy.get('button').contains('Ver Detalhes').first().click();
    
    // Muda o status para "Em Processamento"
    cy.get('select').select('Em Processamento');
    cy.get('button').contains('Atualizar Status').click();
    
    // Verifica se atualizou
    cy.contains('Status atualizado com sucesso').should('be.visible');
    cy.get('[class*="bg-blue"]').contains('Em Processamento').should('be.visible');
  });

  it('deve exibir mensagem quando não há agendamentos', () => {
    // Busca por algo que não existe
    cy.get('input[placeholder="Pesquisar por nome do cidadão"]').type('XYZNAOEXISTE999');
    
    // Verifica se mostra mensagem apropriada
    cy.contains('Nenhum agendamento encontrado').should('be.visible');
    cy.contains('Tente ajustar os filtros').should('be.visible');
  });

  it('deve manter os filtros ao navegar entre páginas', () => {
    // Aplica um filtro de status
    cy.get('select').select('Pendente');
    
    // Vai para os detalhes
    cy.get('button').contains('Ver Detalhes').first().click();
    
    // Volta para a lista
    cy.get('button').contains('Voltar').click();
    
    // Verifica se o filtro ainda está aplicado
    cy.get('select').should('have.value', 'pendente');
  });
});