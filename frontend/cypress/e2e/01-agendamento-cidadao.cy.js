describe('Agendamento de Coleta - Cidadão', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve exibir a página inicial corretamente', () => {
    cy.contains('Sistema de Agendamento').should('be.visible');
    cy.contains('Coleta de Recicláveis').should('be.visible');
    cy.get('button').contains('Agendar Coleta').should('be.visible');
  });

  it('deve navegar para o formulário de agendamento', () => {
    cy.get('button').contains('Agendar Coleta').click();
    cy.url().should('include', '/agendar');
    cy.contains('Agendar Coleta de Recicláveis').should('be.visible');
  });

  it('deve exibir erros de validação em campos obrigatórios', () => {
    cy.visit('/agendar');
    cy.get('button').contains('Confirmar Agendamento').click();
    
    // Verifica se mostra os erros
    cy.contains('Nome completo é obrigatório').should('be.visible');
    cy.contains('Endereço é obrigatório').should('be.visible');
    cy.contains('Telefone é obrigatório').should('be.visible');
  });

  it('deve preencher e enviar o formulário com sucesso', () => {
    cy.visit('/agendar');
    
    // Preenche o formulário
    cy.fillAgendamentoForm({
      nome: 'João Silva Teste',
      rua: 'Rua das Flores',
      numero: '123',
      bairro: 'Centro',
      cidade: 'São Paulo',
      telefone: '11987654321',
      email: 'joao.teste@email.com',
      data: '2025-12-20'
    });

    // Seleciona materiais
    cy.contains('Tipos de materiais').click();
    cy.contains('Papel').click();
    cy.contains('Plástico').click();
    cy.contains('Vidro').click();
    
    // Clica fora para fechar o dropdown
    cy.get('body').click(0, 0);

    // Envia o formulário
    cy.get('button').contains('Confirmar Agendamento').click();

    // Verifica se foi para a página de confirmação
    cy.url().should('include', '/confirmacao');
    cy.contains('Agendamento Confirmado!').should('be.visible');
    cy.contains('Seu protocolo').should('be.visible');
    
    // Verifica se mostra o protocolo
    cy.get('[class*="text-2xl"]').should('match', /^\d{4}-\d{2}-[A-Z0-9]{6}$/);
  });

  it('deve validar formato de telefone', () => {
    cy.visit('/agendar');
    
    // Tenta digitar telefone inválido
    cy.get('input[placeholder="(00) 00000-0000"]').type('123');
    cy.get('input[placeholder="email@exemplo.com"]').click(); // Clica em outro campo
    
    cy.contains('Telefone inválido').should('be.visible');
  });

  it('deve validar formato de email', () => {
    cy.visit('/agendar');
    
    // Tenta digitar email inválido
    cy.get('input[placeholder="email@exemplo.com"]').type('emailinvalido');
    cy.get('input[placeholder="(00) 00000-0000"]').click(); // Clica em outro campo
    
    cy.contains('E-mail inválido').should('be.visible');
  });

  it('deve voltar ao início da página de confirmação', () => {
    // Primeiro faz um agendamento
    cy.visit('/agendar');
    cy.fillAgendamentoForm({
      nome: 'Maria Santos Teste',
      rua: 'Avenida Principal',
      numero: '456',
      bairro: 'Jardim',
      cidade: 'São Paulo',
      telefone: '11912345678',
      email: 'maria.teste@email.com',
      data: '2025-12-25'
    });

    // Seleciona material
    cy.contains('Tipos de materiais').click();
    cy.contains('Metal').click();
    cy.get('body').click(0, 0);

    // Envia
    cy.get('button').contains('Confirmar Agendamento').click();

    // Na página de confirmação, clica em voltar ao início
    cy.get('a').contains('Voltar ao início').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });
});