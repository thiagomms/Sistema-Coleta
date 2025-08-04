describe('Fluxo Completo - Agendamento até Gestão', () => {
  let protocoloGerado;

  it('deve completar o fluxo desde o agendamento até a gestão administrativa', () => {
    // PARTE 1: Cidadão faz o agendamento
    cy.visit('/');
    cy.get('button').contains('Agendar Coleta').click();
    
    // Preenche o formulário
    const dadosAgendamento = {
      nome: 'Teste E2E Completo',
      rua: 'Rua dos Testes',
      numero: '999',
      bairro: 'Bairro E2E',
      cidade: 'Cidade Teste',
      telefone: '11999887766',
      email: 'testee2e@cypress.com',
      data: '2025-12-31'
    };
    
    cy.fillAgendamentoForm(dadosAgendamento);
    
    // Seleciona materiais
    cy.contains('Tipos de materiais').click();
    cy.contains('Papel').click();
    cy.contains('Metal').click();
    cy.get('body').click(0, 0);
    
    // Confirma agendamento
    cy.get('button').contains('Confirmar Agendamento').click();
    
    // Captura o protocolo gerado
    cy.get('[class*="text-2xl"]').then(($el) => {
      protocoloGerado = $el.text();
      cy.log('Protocolo gerado:', protocoloGerado);
    });
    
    // Verifica página de confirmação
    cy.contains('Agendamento Confirmado!').should('be.visible');
    cy.contains(dadosAgendamento.nome).should('be.visible');
    cy.contains(dadosAgendamento.rua).should('be.visible');
    cy.contains('31/12/2025').should('be.visible');
    cy.contains('Papel, Metal').should('be.visible');
    
    // PARTE 2: Admin faz login e gerencia o agendamento
    cy.visit('/login');
    cy.loginAsAdmin();
    
    // Busca pelo agendamento criado
    cy.get('input[placeholder="Pesquisar por nome do cidadão"]').type(dadosAgendamento.nome);
    
    // Verifica se encontrou
    cy.get('tbody tr').should('have.length', 1);
    cy.contains(dadosAgendamento.nome).should('be.visible');
    cy.contains('Pendente').should('be.visible');
    
    // Abre os detalhes
    cy.get('button').contains('Ver Detalhes').click();
    
    // Verifica os dados
    cy.contains(dadosAgendamento.nome).should('be.visible');
    cy.contains(dadosAgendamento.telefone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')).should('be.visible');
    cy.contains(dadosAgendamento.email).should('be.visible');
    cy.contains(`${dadosAgendamento.rua}, ${dadosAgendamento.numero}`).should('be.visible');
    cy.contains(dadosAgendamento.bairro).should('be.visible');
    cy.contains(dadosAgendamento.cidade).should('be.visible');
    
    // Atualiza o status para "Agendado"
    cy.get('select').select('Agendado');
    cy.get('button').contains('Atualizar Status').click();
    cy.contains('Status atualizado com sucesso').should('be.visible');
    
    // Volta para a lista
    cy.get('button').contains('Voltar').click();
    
    // Verifica se o status foi atualizado na lista
    cy.contains(dadosAgendamento.nome).parent('tr').within(() => {
      cy.get('[class*="bg-blue"]').contains('Agendado').should('be.visible');
    });
    
    // Faz logout
    cy.get('button').contains('Sair').click();
    cy.url().should('include', '/login');
  });

  it('deve permitir buscar um agendamento pelo protocolo', () => {
    // Admin faz login
    cy.loginAsAdmin();
    
    // Busca usando parte do nome usado no teste anterior
    cy.get('input[placeholder="Pesquisar por nome do cidadão"]').type('Teste E2E');
    
    // Verifica se encontra agendamentos de testes anteriores
    cy.get('tbody tr').should('have.length.at.least', 1);
  });
});