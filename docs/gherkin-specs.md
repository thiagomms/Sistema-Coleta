# Especificações Gherkin - Sistema de Coleta de Recicláveis

## 📋 Índice
1. [Funcionalidades do Cidadão](#funcionalidades-do-cidadão)
2. [Funcionalidades do Administrador](#funcionalidades-do-administrador)
3. [Validações e Regras de Negócio](#validações-e-regras-de-negócio)

---

## Funcionalidades do Cidadão

### Feature: Agendamento de Coleta de Recicláveis
Como um cidadão  
Eu quero agendar a coleta de materiais recicláveis  
Para contribuir com o meio ambiente e destinar corretamente meus resíduos  

#### Cenário: Acessar página inicial
```gherkin
Dado que eu acesso o sistema de coleta
Quando eu entro na página inicial
Então eu devo ver o título "Sistema de Agendamento"
E devo ver o botão "Agendar Coleta"
E devo ver informações sobre reciclagem
```

#### Cenário: Iniciar agendamento de coleta
```gherkin
Dado que estou na página inicial
Quando eu clico no botão "Agendar Coleta"
Então sou redirecionado para o formulário de agendamento
E vejo o título "Agendar Coleta de Recicláveis"
```

#### Cenário: Preencher formulário com sucesso
```gherkin
Dado que estou na página de agendamento
Quando eu preencho o campo "Nome completo" com "João Silva"
E preencho o campo "Telefone" com "11987654321"
E preencho o campo "Email" com "joao@email.com"
E preencho o campo "Rua" com "Rua das Flores"
E preencho o campo "Número" com "123"
E preencho o campo "Bairro" com "Centro"
E preencho o campo "Cidade" com "São Paulo"
E seleciono a data "25/12/2025"
E seleciono os materiais "Papel, Plástico"
E clico em "Confirmar Agendamento"
Então sou redirecionado para a página de confirmação
E vejo a mensagem "Agendamento Confirmado!"
E vejo meu protocolo de atendimento
```

#### Cenário: Tentar agendar sem preencher campos obrigatórios
```gherkin
Dado que estou na página de agendamento
Quando eu clico em "Confirmar Agendamento" sem preencher os campos
Então vejo mensagens de erro nos campos obrigatórios
E vejo "Nome completo é obrigatório"
E vejo "Telefone é obrigatório"
E vejo "Endereço é obrigatório"
E permaneço na mesma página
```

#### Cenário: Validar formato de telefone
```gherkin
Dado que estou preenchendo o formulário
Quando eu digito "123" no campo telefone
E mudo o foco para outro campo
Então vejo a mensagem "Telefone inválido"
```

#### Cenário: Validar formato de email
```gherkin
Dado que estou preenchendo o formulário
Quando eu digito "emailinvalido" no campo email
E mudo o foco para outro campo
Então vejo a mensagem "E-mail inválido"
```

#### Cenário: Selecionar data passada
```gherkin
Dado que estou preenchendo o formulário
Quando eu seleciono uma data anterior a hoje
E tento confirmar o agendamento
Então vejo a mensagem "Data deve ser futura"
```

#### Cenário: Agendar sem selecionar materiais
```gherkin
Dado que preenchi todos os dados pessoais
Quando eu tento confirmar sem selecionar materiais
Então vejo a mensagem "Selecione pelo menos um tipo de material"
```

#### Cenário: Consultar agendamento por protocolo
```gherkin
Dado que tenho um protocolo "2025-01-ABC123"
Quando eu acesso a página de consulta
E digito o protocolo
E clico em "Consultar"
Então vejo os detalhes do meu agendamento
```

---

## Funcionalidades do Administrador

### Feature: Autenticação de Administrador
Como um administrador  
Eu quero fazer login no sistema  
Para gerenciar os agendamentos de coleta  

#### Cenário: Acessar página de login
```gherkin
Dado que acesso "/login"
Então vejo o formulário de login
E vejo os campos "Email" e "Senha"
E vejo o botão "Login"
```

#### Cenário: Login com credenciais válidas
```gherkin
Dado que estou na página de login
Quando eu preencho "Email" com "admin@coletareciclaveis.com"
E preencho "Senha" com "admin123"
E clico em "Login"
Então sou redirecionado para "/admin/agendamentos"
E vejo "Bem-vindo, Administrador"
```

#### Cenário: Login com credenciais inválidas
```gherkin
Dado que estou na página de login
Quando eu preencho com credenciais incorretas
E clico em "Login"
Então vejo a mensagem "E-mail ou senha inválidos"
E permaneço na página de login
```

#### Cenário: Acessar área protegida sem autenticação
```gherkin
Dado que não estou autenticado
Quando eu tento acessar "/admin/agendamentos"
Então sou redirecionado para "/login"
E vejo a mensagem "AUTENTICAÇÃO NECESSÁRIA"
```

#### Cenário: Fazer logout
```gherkin
Dado que estou autenticado como administrador
Quando eu clico em "Sair"
Então sou redirecionado para a página de login
E não vejo mensagem de erro
```

### Feature: Gestão de Agendamentos
Como um administrador  
Eu quero gerenciar os agendamentos  
Para organizar as coletas de materiais  

#### Cenário: Visualizar lista de agendamentos
```gherkin
Dado que estou autenticado como administrador
Quando acesso a página de agendamentos
Então vejo a tabela com todos os agendamentos
E vejo as colunas "Nome", "Data", "Materiais", "Status", "Ações"
```

#### Cenário: Filtrar agendamentos por nome
```gherkin
Dado que estou na lista de agendamentos
Quando eu digito "João" no campo de busca
Então vejo apenas agendamentos que contém "João" no nome
```

#### Cenário: Filtrar agendamentos por data
```gherkin
Dado que estou na lista de agendamentos
Quando eu seleciono a data "10/08/2025"
Então vejo apenas agendamentos dessa data
```

#### Cenário: Filtrar agendamentos por status
```gherkin
Dado que estou na lista de agendamentos
Quando eu seleciono o status "Pendente"
Então vejo apenas agendamentos com status "Pendente"
```

#### Cenário: Visualizar detalhes de um agendamento
```gherkin
Dado que estou na lista de agendamentos
Quando eu clico em "Ver Detalhes" de um agendamento
Então sou direcionado para a página de detalhes
E vejo todas as informações do agendamento
E vejo os dados do solicitante
E vejo o endereço completo
E vejo os materiais selecionados
```

#### Cenário: Atualizar status de agendamento
```gherkin
Dado que estou na página de detalhes
Quando eu seleciono o novo status "Em Processamento"
E clico em "Atualizar Status"
Então vejo a mensagem "Status atualizado com sucesso"
E o status é atualizado para "Em Processamento"
```

#### Cenário: Voltar da página de detalhes
```gherkin
Dado que estou visualizando detalhes de um agendamento
Quando eu clico em "Voltar"
Então retorno para a lista de agendamentos
E meus filtros anteriores são mantidos
```

---

## Validações e Regras de Negócio

### Feature: Validações de Dados
Como sistema  
Eu quero validar os dados inseridos  
Para garantir a integridade das informações  

#### Cenário: Validar protocolo único
```gherkin
Dado que um agendamento é criado
Quando o sistema gera um protocolo
Então o protocolo deve seguir o formato "YYYY-MM-XXXXXX"
E deve ser único no sistema
```

#### Cenário: Validar campos obrigatórios no backend
```gherkin
Dado que recebo uma requisição de agendamento
Quando algum campo obrigatório está vazio
Então retorno erro 400
E mensagem indicando os campos faltantes
```

#### Cenário: Validar formato de dados
```gherkin
Dado que recebo dados de agendamento
Quando o telefone não tem 11 dígitos
Ou o email não tem formato válido
Ou a data não está no formato correto
Então retorno erro 400
E mensagem específica do erro
```

### Feature: Segurança
Como sistema  
Eu quero garantir a segurança  
Para proteger dados sensíveis  

#### Cenário: Criptografar senhas
```gherkin
Dado que um administrador é cadastrado
Quando a senha é armazenada
Então ela deve ser criptografada com bcrypt
E nunca deve ser armazenada em texto plano
```

#### Cenário: Validar token JWT
```gherkin
Dado que recebo uma requisição para área protegida
Quando verifico o token JWT
E o token é inválido ou expirado
Então retorno erro 401
E mensagem "Token inválido"
```

#### Cenário: Proteger rotas administrativas
```gherkin
Dado que uma rota é administrativa
Quando recebo requisição sem token válido
Então retorno erro 401
E não processo a requisição
```

### Feature: Tratamento de Erros
Como sistema  
Eu quero tratar erros adequadamente  
Para fornecer feedback claro aos usuários  

#### Cenário: Erro de conexão com banco
```gherkin
Dado que ocorre erro de conexão com banco
Quando processo uma requisição
Então retorno erro 500
E mensagem genérica ao usuário
E logo detalhes do erro internamente
```

#### Cenário: Recurso não encontrado
```gherkin
Dado que busco um agendamento
Quando o ID não existe
Então retorno erro 404
E mensagem "Agendamento não encontrado"
```

---

## 📝 Notas sobre os Cenários

1. **Linguagem Natural**: Os cenários foram escritos em português para facilitar compreensão por stakeholders não técnicos
2. **Formato Gherkin**: Segue o padrão Given-When-Then (Dado-Quando-Então)
3. **Cobertura**: Os cenários cobrem fluxos principais, alternativos e de exceção
4. **Automação**: Todos os cenários podem ser automatizados usando Cucumber ou similar
5. **Manutenção**: Cenários devem ser atualizados conforme sistema evolui

## 🔗 Referências
- [Cucumber Documentation](https://cucumber.io/docs/gherkin/)
- [BDD - Behavior Driven Development](https://cucumber.io/docs/bdd/)