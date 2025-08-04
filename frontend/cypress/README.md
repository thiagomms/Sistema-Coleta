# Testes E2E com Cypress

## 📋 Visão Geral

Este diretório contém os testes End-to-End (E2E) automatizados da aplicação de Coleta de Recicláveis, utilizando o framework Cypress.

## 🚀 Configuração

### 1. Instalar Cypress
```bash
cd frontend
npm install --save-dev cypress
```

### 2. Executar os testes

**Modo Interativo (com interface gráfica):**
```bash
npm run cypress:open
```

**Modo Headless (sem interface):**
```bash
npm run test:e2e
```

## 📁 Estrutura dos Testes

```
cypress/
├── e2e/
│   ├── 01-agendamento-cidadao.cy.js    # Testes do fluxo de agendamento
│   ├── 02-login-admin.cy.js            # Testes de autenticação
│   ├── 03-gestao-agendamentos.cy.js    # Testes da área administrativa
│   └── 04-fluxo-completo.cy.js         # Teste integrado do fluxo completo
├── fixtures/
│   └── agendamentos.json               # Dados de teste
├── support/
│   ├── commands.js                     # Comandos customizados
│   └── e2e.js                          # Configurações globais
└── README.md                           # Esta documentação
```

## 🧪 Testes Implementados

### 1. Agendamento de Coleta (Cidadão)
- Navegação pela página inicial
- Preenchimento do formulário
- Validações de campos obrigatórios
- Validação de formato de telefone e email
- Seleção de materiais
- Confirmação de agendamento
- Exibição de protocolo

### 2. Login de Administrador
- Exibição correta da página de login
- Validação de campos obrigatórios
- Erro com credenciais inválidas
- Login bem-sucedido
- Redirecionamento para rotas protegidas
- Logout sem exibir mensagem de erro

### 3. Gestão de Agendamentos
- Listagem de agendamentos
- Filtros por nome, data e status
- Navegação para detalhes
- Atualização de status
- Mensagens de feedback

### 4. Fluxo Completo
- Teste integrado desde o agendamento até a gestão administrativa
- Verificação de persistência de dados
- Atualização de status

## 📝 Comandos Customizados

### `cy.loginAsAdmin()`
Realiza login automático como administrador.

### `cy.fillAgendamentoForm(data)`
Preenche o formulário de agendamento com os dados fornecidos.

## ⚠️ Pré-requisitos

1. **Backend rodando** em `http://localhost:3333`
2. **Frontend rodando** em `http://localhost:5173`
3. **Banco de dados** com dados iniciais (seeds)

## 🏃 Executando os Testes

### Para executar todos os testes:
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev

# Terminal 3 - Testes
cd frontend
npm run test:e2e
```

### Para executar um teste específico:
```bash
npx cypress run --spec "cypress/e2e/01-agendamento-cidadao.cy.js"
```

## 🐛 Resolução de Problemas

### Erro: "Cannot connect to baseUrl"
- Certifique-se de que o frontend está rodando em `http://localhost:5173`

### Erro: "Network error"
- Verifique se o backend está rodando em `http://localhost:3333`

### Testes falhando aleatoriamente
- Aumente os timeouts no `cypress.config.js`
- Verifique se há dados no banco (execute os seeds)

## 📊 Relatórios

Os screenshots de falhas são salvos em `cypress/screenshots/`
Os vídeos (se habilitados) são salvos em `cypress/videos/`