// ***********************************************
// Comandos customizados do Cypress
// ***********************************************

// Comando para fazer login como admin
Cypress.Commands.add('loginAsAdmin', () => {
  cy.visit('/login');
  cy.get('input[placeholder="Digite seu e-mail"]').type('admin@coletareciclaveis.com');
  cy.get('input[placeholder="Digite sua senha"]').type('admin123');
  cy.get('button').contains('Login').click();
  cy.url().should('include', '/admin/agendamentos');
});

// Comando para preencher formulário de agendamento
Cypress.Commands.add('fillAgendamentoForm', (data) => {
  cy.get('input[placeholder="Nome completo"]').type(data.nome);
  cy.get('input[placeholder="Rua ou Avenida"]').type(data.rua);
  cy.get('input[placeholder="Número"]').type(data.numero);
  cy.get('input[placeholder="Bairro"]').type(data.bairro);
  cy.get('input[placeholder="Cidade"]').type(data.cidade);
  cy.get('input[placeholder="(00) 00000-0000"]').type(data.telefone);
  cy.get('input[placeholder="email@exemplo.com"]').type(data.email);
  cy.get('input[type="date"]').type(data.data);
});