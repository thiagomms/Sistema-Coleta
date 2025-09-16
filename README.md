# Sistema de Agendamento de Coleta de Recicláveis

## 📋 Índice

1. [Descrição do Projeto](#descrição-do-projeto)
2. [Requisitos](#requisitos)
3. [Tecnologias Utilizadas](#tecnologias-utilizadas)
4. [Configuração e Instalação](#configuração-e-instalação)
5. [Execução do Sistema](#execução-do-sistema)
6. [Testes](#testes)
7. [Estrutura do Projeto](#estrutura-do-projeto)
8. [API Documentation](#api-documentation)
9. [Revisão de Código](#revisão-de-código)
10. [Documentação Complementar](#documentação-complementar)
11. [Bugs Identificados](#bugs-identificados)
12. [Requisitos Não Atendidos](#requisitos-não-atendidos)

## 📝 Descrição do Projeto

Sistema web para agendamento de coleta de materiais recicláveis, permitindo que cidadãos solicitem coletas e administradores gerenciem os agendamentos.

### Funcionalidades Principais:
- **Cidadãos**: Agendar coleta de materiais recicláveis sem necessidade de autenticação
- **Administradores**: Gerenciar agendamentos com autenticação segura
- **Sistema de Protocolo**: Geração automática de protocolos únicos para cada agendamento

## 🔧 Requisitos

### Pré-requisitos
- Node.js v18+ 
- PostgreSQL 14+
- NPM ou Yarn

## 💻 Tecnologias Utilizadas

### Backend
- **Node.js** com Express.js
- **JavaScript** 
- **TypeORM** como ORM
- **PostgreSQL** como banco de dados
- **JWT** para autenticação
- **Jest** para testes
- **Bcrypt** para criptografia de senhas

### Frontend
- **React** com TypeScript
- **Vite** como bundler
- **Tailwind CSS** para estilização
- **Axios** para requisições HTTP
- **React Router** para roteamento
- **Cypress** para testes E2E

## 🚀 Configuração e Instalação

### 1. Clone o repositório
```bash
git clone [URL_DO_REPOSITORIO]
cd project-Coleta
```

### 2. Configuração do Banco de Dados

Crie um banco de dados PostgreSQL:
```sql
CREATE DATABASE reciclagem;
```

### 3. Configuração do Backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` baseado no `.env.example`:
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=sua_senha_aqui
DB_NAME=coleta_reciclaveis

# JWT
JWT_SECRET=seu_secret_aqui

# Server
PORT=3333
```

Execute as migrações:
```bash
npm run migration:run
```

Popule o banco com dados iniciais:
```bash
npm run seed:admin
npm run seed:materials
npm run seed:agendamentos
```

### Administrador
- **Email**: admin@coletareciclaveis.com
- **Senha**: admin123

### 4. Configuração do Frontend

```bash
cd ../frontend
npm install
```

## ▶️ Execução do Sistema

### Backend
```bash
cd backend
npm start
```
O servidor iniciará em `http://localhost:3333`

### Frontend
```bash
cd frontend
npm run dev
```
A aplicação estará disponível em `http://localhost:5173`

## 🧪 Testes

### Testes Unitários (Backend)
```bash
cd backend
npm test
```

### Testes E2E (Frontend)
```bash
cd frontend

# Modo interativo
npm run cypress:open

# Modo headless
npm run test:e2e
```

### Cobertura de Testes
- **Backend**: 3 suítes de testes unitários cobrindo regras de negócio
- **API**: 1 suíte de testes de integração
- **Frontend**: 5 suítes de testes E2E com Cypress

## 📁 Estrutura do Projeto

```
project-Coleta/
├── backend/
│   ├── src/
│   │   ├── config/         # Configurações (DB, Auth)
│   │   ├── controllers/    # Controladores REST
│   │   ├── database/       # Migrações e seeds
│   │   ├── errors/         # Classes de erro customizadas
│   │   ├── middlewares/    # Middlewares Express
│   │   ├── models/         # Modelos do TypeORM
│   │   ├── repositories/   # Camada de dados
│   │   ├── routes/         # Definição de rotas
│   │   ├── services/       # Lógica de negócio
│   │   └── utils/          # Utilitários
│   └── tests/              # Testes unitários e integração
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── contexts/       # Contextos React
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── services/       # Serviços de API
│   │   └── types/          # Definições TypeScript
│   └── cypress/            # Testes E2E
│
└── docs/                   # Documentação adicional
```

## 📚 API Documentation

### Endpoints Públicos

#### POST /agendamentos
Cria um novo agendamento de coleta
```json
{
  "nomeCompleto": "string",
  "telefone": "string",
  "email": "string",
  "ruaEndereco": "string",
  "numeroEndereco": "string",
  "bairroEndereco": "string",
  "cidadeEndereco": "string",
  "dataSugerida": "YYYY-MM-DD",
  "materiaisIds": ["uuid"]
}
```

#### GET /agendamentos/protocolo/:protocolo
Busca agendamento por protocolo

#### GET /materiais
Lista todos os materiais disponíveis

### Endpoints Protegidos (Requer Autenticação)

#### POST /auth/login
Autenticação de administrador
```json
{
  "email": "string",
  "password": "string"
}
```

#### GET /agendamentos
Lista todos os agendamentos (com filtros opcionais)

#### GET /agendamentos/:id
Detalhes de um agendamento específico

#### PATCH /agendamentos/:id/status
Atualiza status de um agendamento
```json
{
  "status": "pendente|agendado|em_andamento|concluido|cancelado"
}
```

## 🔍 Revisão de Código

### Pontos Positivos ✅
1. **Separação de Responsabilidades**: Arquitetura em camadas bem definida (Controller → Service → Repository)
2. **Validação de Dados**: Middlewares de validação robustos
3. **Tratamento de Erros**: Sistema centralizado de tratamento de erros
4. **Segurança**: Senhas criptografadas, JWT para autenticação
5. **Testes**: Boa cobertura de testes unitários e E2E

### Melhorias Sugeridas 🔧

#### 1. Performance
- **Problema**: Queries N+1 ao buscar agendamentos com materiais
- **Solução**: Implementar eager loading no TypeORM
```javascript
// Atual
const agendamentos = await this.repository.find();

// Melhorado
const agendamentos = await this.repository.find({
  relations: ['materiais']
});
```

#### 2. Validação de Dados
- **Problema**: Validações duplicadas entre frontend e backend
- **Solução**: Implementar schema compartilhado usando Joi ou Yup

#### 3. Documentação da API
- **Problema**: Falta documentação interativa da API
- **Solução**: Implementar Swagger/OpenAPI
```javascript
// Adicionar swagger-jsdoc e swagger-ui-express
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
```

#### 4. Cache
- **Problema**: Materiais são consultados frequentemente mas raramente mudam
- **Solução**: Implementar cache Redis para materiais
```javascript
const materials = await redis.get('materials') || 
                  await materialService.list();
```

#### 5. Logging
- **Problema**: Logs básicos apenas no console
- **Solução**: Implementar Winston para logs estruturados
```javascript
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

#### 6. Rate Limiting
- **Problema**: API pública sem proteção contra spam
- **Solução**: Implementar express-rate-limit
```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // limite de requisições
});
app.use('/api/agendamentos', limiter);
```

#### 7. Paginação
- **Problema**: Lista de agendamentos sem paginação
- **Solução**: Implementar paginação no backend
```javascript
const { page = 1, limit = 10 } = req.query;
const offset = (page - 1) * limit;
```

#### 8. Internacionalização
- **Problema**: Mensagens hardcoded em português
- **Solução**: Implementar i18n para suportar múltiplos idiomas

## 📋 Documentação Complementar

### 🎯 **[LEIA ANTES DA ENTREVISTA](./docs/LEIA-ME-ANTES-DA-ENTREVISTA.md)** 🚀 - **Guia rápido com tudo que você precisa!**

- [Especificações Gherkin](./docs/gherkin-specs.md) - Cenários de teste em linguagem natural
- [Plano de Testes](./docs/test-plan.md) - Estratégia completa de testes
- [Manual do Usuário](./docs/user-manual.md) - Guia de uso do sistema
- **[Roadmap do Projeto](./docs/project-roadmap.md)** ⭐ - **Arquitetura e fluxo completo do sistema**
- **[Fluxo de Autenticação](./docs/authentication-flow.md)** 🔐 - **Guia visual de como funciona o login/JWT**
- **[Diagramas Visuais](./docs/visual-diagrams.md)** 🎨 - **Todos os diagramas do sistema em um só lugar**
- **[Guia de Qualidade Frontend](./docs/frontend-quality-guide.md)** 🎯 - **Análise completa de qualidade para QA**
- **[Mapa da Arquitetura Frontend](./docs/frontend-architecture-map.md)** 🗺️ - **Estrutura e fluxos do frontend**
- **[Guia para Entrevista QA](./docs/qa-interview-guide.md)** 💼 - **Respostas e demonstrações para entrevista**
- **[Dashboard de Qualidade](./docs/quality-dashboard.md)** 📊 - **Métricas e KPIs visuais do projeto**
- **[Analogia com Restaurante](./docs/sistema-restaurante-analogia.md)** 🍽️ - **Explicação simples usando iFood como exemplo**
- **[Explicação Ultra Simples](./docs/explicacao-simples-restaurante.md)** 🍕 - **Roteiro de 2 minutos para apresentar**
- **[Cheat Sheet - Cola Rápida](./docs/cheat-sheet-apresentacao.md)** 📌 - **Respostas prontas se você se perder**
- **[Desenhos para Quadro](./docs/desenhos-quadro-branco.md)** ✏️ - **Diagramas simples para desenhar na hora**

## 🐛 Bugs Identificados

### Bug #1: Filtro de Data com Timezone Incorreto
**Severidade**: Média  
**Descrição**: Ao filtrar agendamentos por data, agendamentos criados após 21h não aparecem no filtro do dia correto devido a conversão de timezone.  
**Passos para Reproduzir**:
1. Criar agendamento com data 10/08/2025 às 22h (horário local)
2. Filtrar por data 10/08/2025
3. Agendamento não aparece no resultado

**Impacto**: Usuários podem não encontrar agendamentos ao filtrar por data  
**Solução Proposta**: Armazenar datas sem timezone (DATE ao invés de TIMESTAMP) ou ajustar a query para considerar timezone local

### Bug #2: Validação de Telefone Inconsistente
**Severidade**: Baixa  
**Descrição**: Frontend aceita telefone no formato (11) 98765-4321, mas backend espera 11987654321  
**Passos para Reproduzir**:
1. Preencher formulário com telefone formatado
2. Enviar formulário
3. Erro de validação ocasional

**Impacto**: Confusão do usuário sobre formato aceito  
**Solução Proposta**: Normalizar telefone no frontend antes de enviar ou aceitar ambos formatos no backend

## ❌ Requisitos Não Atendidos

### RQ-NF13: Dockerização (Opcional)
**Motivo**: Priorização de funcionalidades core e testes. A dockerização, sendo opcional, foi deixada para implementação futura.  
**Impacto**: Processo de instalação mais manual  
**Solução**: Criar Dockerfile e docker-compose.yml em sprint futura

### Migração Automática em Produção
**Requisito Parcial**: Migrações foram implementadas mas requerem execução manual  
**Motivo**: Segurança - migrações automáticas em produção podem causar perda de dados  
**Solução Atual**: Scripts npm para executar migrações manualmente

## 👥 Credenciais de Teste



