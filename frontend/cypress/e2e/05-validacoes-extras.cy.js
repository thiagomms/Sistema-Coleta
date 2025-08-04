describe('Validações Extras e Edge Cases', () => {
  
  it('deve lidar com tentativa de agendamento com data passada', () => {
    cy.visit('/agendar');
    
    // Preenche com data passada
    const dataPassada = new Date();
    dataPassada.setDate(dataPassada.getDate() - 1);
    const dataFormatada = dataPassada.toISOString().split('T')[0];
    
    cy.fillAgendamentoForm({
      nome: 'Teste Data Passada',
      rua: 'Rua Teste',
      numero: '100',
      bairro: 'Centro',
      cidade: 'São Paulo',
      telefone: '11999999999',
      email: 'teste@email.com',
      data: dataFormatada
    });
    
    // Seleciona material
    cy.contains('Tipos de materiais').click();
    cy.contains('Papel').click();
    cy.get('body').click(0, 0);
    
    // Tenta enviar
    cy.get('button').contains('Confirmar Agendamento').click();
    
    // Deve mostrar erro
    cy.contains('Data deve ser futura').should('be.visible');
  });

  it('deve exigir seleção de pelo menos um material', () => {
    cy.visit('/agendar');
    
    // Preenche tudo menos materiais
    cy.fillAgendamentoForm({
      nome: 'Teste Sem Material',
      rua: 'Rua Teste',
      numero: '200',
      bairro: 'Centro',
      cidade: 'São Paulo',
      telefone: '11888888888',
      email: 'teste2@email.com',
      data: '2025-12-30'
    });
    
    // Tenta enviar sem selecionar materiais
    cy.get('button').contains('Confirmar Agendamento').click();
    
    // Deve mostrar erro
    cy.contains('Selecione pelo menos um tipo de material').should('be.visible');
  });

  it('deve manter dados do formulário ao corrigir erros', () => {
    cy.visit('/agendar');
    
    const dados = {
      nome: 'Teste Persistência',
      rua: 'Rua da Persistência',
      numero: '300',
      bairro: 'Bairro Teste',
      cidade: 'Cidade Teste',
      telefone: '11777777777',
      email: 'persistencia@test.com'
    };
    
    // Preenche o formulário (sem data)
    cy.get('input[placeholder="Nome completo"]').type(dados.nome);
    cy.get('input[placeholder="Rua ou Avenida"]').type(dados.rua);
    cy.get('input[placeholder="Número"]').type(dados.numero);
    cy.get('input[placeholder="Bairro"]').type(dados.bairro);
    cy.get('input[placeholder="Cidade"]').type(dados.cidade);
    cy.get('input[placeholder="(00) 00000-0000"]').type(dados.telefone);
    cy.get('input[placeholder="email@exemplo.com"]').type(dados.email);
    
    // Tenta enviar sem data
    cy.get('button').contains('Confirmar Agendamento').click();
    
    // Verifica se os dados permanecem
    cy.get('input[placeholder="Nome completo"]').should('have.value', dados.nome);
    cy.get('input[placeholder="Rua ou Avenida"]').should('have.value', dados.rua);
    cy.get('input[placeholder="Número"]').should('have.value', dados.numero);
    cy.get('input[placeholder="Bairro"]').should('have.value', dados.bairro);
    cy.get('input[placeholder="Cidade"]').should('have.value', dados.cidade);
    cy.get('input[placeholder="email@exemplo.com"]').should('have.value', dados.email);
  });

  it('deve lidar com sessão expirada graciosamente', () => {
    // Faz login
    cy.loginAsAdmin();
    
    // Simula logout (limpa localStorage)
    cy.window().then((win) => {
      win.localStorage.clear();
    });
    
    // Tenta acessar área protegida
    cy.visit('/admin/agendamentos');
    
    // Deve redirecionar para login com mensagem
    cy.url().should('include', '/login');
    cy.contains('AUTENTICAÇÃO NECESSÁRIA').should('be.visible');
  });

  it('deve ter navegação acessível por teclado', () => {
    cy.visit('/');
    
    // Navega com Tab até o botão de agendar
    cy.get('body').tab();
    cy.focused().should('contain', 'Agendar Coleta');
    
    // Pressiona Enter para navegar
    cy.focused().type('{enter}');
    cy.url().should('include', '/agendar');
  });

  it('deve exibir estado de carregamento durante operações', () => {
    cy.visit('/agendar');
    
    // Preenche formulário válido
    cy.fillAgendamentoForm({
      nome: 'Teste Loading',
      rua: 'Rua Loading',
      numero: '400',
      bairro: 'Centro',
      cidade: 'São Paulo',
      telefone: '11666666666',
      email: 'loading@test.com',
      data: '2025-12-25'
    });
    
    // Seleciona material
    cy.contains('Tipos de materiais').click();
    cy.contains('Vidro').click();
    cy.get('body').click(0, 0);
    
    // Intercepta a requisição para verificar loading
    cy.intercept('POST', '**/agendamentos', (req) => {
      req.reply((res) => {
        // Adiciona delay para ver o loading
        res.delay(1000);
        res.send();
      });
    }).as('createAgendamento');
    
    // Envia formulário
    cy.get('button').contains('Confirmar Agendamento').click();
    
    // Verifica se mostra estado de loading
    cy.get('button').contains('Confirmando...').should('be.visible');
    cy.get('button').should('be.disabled');
    
    // Aguarda resposta
    cy.wait('@createAgendamento');
  });

  it('deve lidar com erro de rede ao fazer agendamento', () => {
    cy.visit('/agendar');
    
    // Preenche formulário
    cy.fillAgendamentoForm({
      nome: 'Teste Erro Rede',
      rua: 'Rua Erro',
      numero: '500',
      bairro: 'Centro',
      cidade: 'São Paulo',
      telefone: '11555555555',
      email: 'erro@test.com',
      data: '2025-12-28'
    });
    
    // Seleciona material
    cy.contains('Tipos de materiais').click();
    cy.contains('Metal').click();
    cy.get('body').click(0, 0);
    
    // Simula erro de rede
    cy.intercept('POST', '**/agendamentos', {
      forceNetworkError: true
    }).as('networkError');
    
    // Tenta enviar
    cy.get('button').contains('Confirmar Agendamento').click();
    
    // Deve mostrar erro
    cy.contains('Erro ao criar agendamento').should('be.visible');
  });
});