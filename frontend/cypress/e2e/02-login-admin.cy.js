describe('Login de Administrador', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('deve exibir a página de login corretamente', () => {
    cy.contains('Admin Login').should('be.visible');
    cy.contains('Acesse a área administrativa').should('be.visible');
    cy.get('input[placeholder="Digite seu e-mail"]').should('be.visible');
    cy.get('input[placeholder="Digite sua senha"]').should('be.visible');
    cy.get('button').contains('Login').should('be.visible');
  });

  it('deve exibir as credenciais de teste', () => {
    cy.contains('Credenciais de acesso:').should('be.visible');
    cy.contains('E-mail: admin@coletareciclaveis.com').should('be.visible');
    cy.contains('Senha: admin123').should('be.visible');
  });

  it('deve exibir erro ao tentar login com campos vazios', () => {
    cy.get('button').contains('Login').click();
    cy.contains('Por favor, preencha todos os campos').should('be.visible');
  });

  it('deve exibir erro ao tentar login com credenciais inválidas', () => {
    cy.get('input[placeholder="Digite seu e-mail"]').type('usuario@invalido.com');
    cy.get('input[placeholder="Digite sua senha"]').type('senhaerrada');
    cy.get('button').contains('Login').click();
    
    // Aguarda a resposta da API
    cy.contains('E-mail ou senha inválidos', { timeout: 10000 }).should('be.visible');
  });

  it('deve fazer login com sucesso', () => {
    cy.get('input[placeholder="Digite seu e-mail"]').type('admin@coletareciclaveis.com');
    cy.get('input[placeholder="Digite sua senha"]').type('admin123');
    cy.get('button').contains('Login').click();
    
    // Verifica se foi redirecionado para a área admin
    cy.url().should('include', '/admin/agendamentos');
    cy.contains('Agendamentos').should('be.visible');
    cy.contains('Bem-vindo, Administrador').should('be.visible');
  });

  it('deve permitir voltar ao início', () => {
    cy.get('a').contains('Voltar ao início').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.contains('Sistema de Agendamento').should('be.visible');
  });

  it('deve exibir mensagem de autenticação necessária ao acessar rota protegida', () => {
    // Tenta acessar diretamente uma rota protegida
    cy.visit('/admin/agendamentos');
    
    // Deve ser redirecionado para login com mensagem
    cy.url().should('include', '/login');
    cy.contains('AUTENTICAÇÃO NECESSÁRIA').should('be.visible');
    cy.contains('Você precisa estar autenticado').should('be.visible');
  });

  it('deve fazer logout corretamente', () => {
    // Primeiro faz login
    cy.loginAsAdmin();
    
    // Clica no botão de sair
    cy.get('button').contains('Sair').click();
    
    // Verifica se voltou para o login
    cy.url().should('include', '/login');
    
    // Verifica que NÃO mostra a mensagem de autenticação necessária
    cy.contains('AUTENTICAÇÃO NECESSÁRIA').should('not.exist');
  });
});