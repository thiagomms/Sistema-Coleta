# 🗺️ Roadmap do Projeto - Sistema de Coleta de Recicláveis

## 🎨 Diagramas Visuais do Sistema

### 1. Visão Geral da Navegação
![Fluxo de Navegação](diagrams/navigation-flow.png)
*Mostra como usuários (cidadãos e admins) navegam pelo sistema*

### 2. Fluxo de Autenticação Detalhado
![Sequência de Autenticação](diagrams/auth-sequence.png)
*Passo a passo do processo de login com JWT*

### 3. Arquitetura em Camadas
![Arquitetura do Sistema](diagrams/architecture-layers.png)
*Como Frontend, Backend e Database se conectam*

### 4. Fluxo de Agendamento
![Processo de Agendamento](diagrams/scheduling-flow.png)
*Jornada do cidadão ao criar um agendamento*

### 5. Tecnologias Utilizadas
![Mapa de Tecnologias](diagrams/tech-mindmap.png)
*Todas as tecnologias e onde são aplicadas*

## 📌 Visão Geral Rápida

Este é um sistema web para agendamento de coleta de materiais recicláveis com duas interfaces principais:
- **Pública**: Cidadãos agendam coletas (sem login)
- **Administrativa**: Funcionários gerenciam agendamentos (com login)

## 🏗️ Arquitetura do Sistema

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │         │                 │
│    Frontend     │ <-----> │     Backend     │ <-----> │   PostgreSQL    │
│  (React + TS)   │  HTTP   │ (Node + Express)│         │    Database     │
│                 │         │                 │         │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
     Port 5173                   Port 3333                  Port 5432
```

## 🔐 Fluxo de Autenticação Detalhado

### 1. **Onde Começa a Autenticação?**

#### Frontend - Ponto de Entrada:
```
frontend/src/pages/Login.tsx
```
- Usuário digita email e senha
- Ao clicar em "Entrar", chama `handleSubmit()`
- Que chama `login()` do AuthContext

#### Frontend - Context de Autenticação:
```
frontend/src/contexts/AuthContext.tsx
```
```javascript
const login = async (email, password) => {
  // 1. Chama o serviço de autenticação
  const response = await authService.login(email, password)
  
  // 2. Salva o token no localStorage
  localStorage.setItem('token', response.token)
  
  // 3. Atualiza o estado global
  setUser(response.user)
  setIsAuthenticated(true)
}
```

#### Frontend - Serviço de API:
```
frontend/src/services/authService.ts
```
```javascript
login: async (email, password) => {
  // Envia POST para o backend
  const response = await api.post('/auth/login', { email, password })
  return response.data
}
```

### 2. **Fluxo no Backend**

#### Rota de Login:
```
backend/src/routes/authRoutes.js
```
```javascript
router.post('/login', AuthController.login)
```

#### Controller:
```
backend/src/controllers/AuthController.js
```
```javascript
async login(req, res) {
  const { email, password } = req.body
  
  // 1. Busca usuário no banco
  const user = await AuthService.authenticate(email, password)
  
  // 2. Gera token JWT
  const token = AuthService.generateToken(user)
  
  // 3. Retorna token e dados do usuário
  return res.json({ token, user })
}
```

#### Service:
```
backend/src/services/AuthService.js
```
```javascript
async authenticate(email, password) {
  // 1. Busca usuário no banco
  const user = await UserRepository.findByEmail(email)
  
  // 2. Verifica senha com bcrypt
  const validPassword = await bcrypt.compare(password, user.password)
  
  // 3. Retorna usuário ou lança erro
  if (!validPassword) throw new Error('Invalid credentials')
  
  return user
}

generateToken(user) {
  // Cria JWT com dados do usuário
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  )
}
```

### 3. **Proteção de Rotas**

#### Frontend - ProtectedRoute:
```
frontend/src/components/ProtectedRoute.tsx
```
- Verifica se existe token no localStorage
- Se não, redireciona para /login
- Se sim, renderiza a página protegida

#### Backend - Middleware de Autenticação:
```
backend/src/middlewares/authMiddleware.js
```
```javascript
function authMiddleware(req, res, next) {
  // 1. Pega token do header Authorization
  const token = req.headers.authorization?.split(' ')[1]
  
  // 2. Verifica se token existe
  if (!token) return res.status(401).json({ error: 'No token' })
  
  // 3. Valida token com JWT
  const decoded = jwt.verify(token, process.env.JWT_SECRET)
  
  // 4. Adiciona usuário na requisição
  req.user = decoded
  
  // 5. Continua para a próxima função
  next()
}
```

## 📊 Fluxo de Dados Completo

### Agendamento de Coleta (Público):

```
1. Cidadão acessa /agendamento
   └── AgendamentoForm.tsx

2. Preenche formulário
   └── handleSubmit()
       └── agendamentoService.create(data)
           └── POST /api/agendamentos

3. Backend processa
   └── AgendamentoController.create()
       └── AgendamentoService.create()
           └── AgendamentoRepository.save()
               └── PostgreSQL INSERT

4. Retorna protocolo
   └── Navigate to /confirmacao
       └── Mostra protocolo e detalhes
```

### Gestão de Agendamentos (Admin):

```
1. Admin acessa /admin/agendamentos
   └── ProtectedRoute verifica auth
       └── Se não autenticado → /login

2. Lista agendamentos
   └── AgendamentosList.tsx
       └── useEffect() → agendamentoService.list()
           └── GET /api/admin/agendamentos (com token)
               └── authMiddleware valida token
                   └── AgendamentoController.list()

3. Atualiza status
   └── agendamentoService.updateStatus()
       └── PUT /api/admin/agendamentos/:id
           └── authMiddleware → Controller → Service → Repository
```

## 🔍 Como Navegar no Código

### 1. **Começar pelo Frontend**
```bash
frontend/
├── src/
│   ├── pages/          # Páginas da aplicação
│   ├── components/     # Componentes reutilizáveis
│   ├── services/       # Comunicação com API
│   ├── contexts/       # Estado global (Auth)
│   └── App.tsx         # Rotas principais
```

### 2. **Entender o Backend**
```bash
backend/
├── src/
│   ├── routes/         # Define endpoints da API
│   ├── controllers/    # Lógica dos endpoints
│   ├── services/       # Regras de negócio
│   ├── repositories/   # Acesso ao banco
│   ├── models/         # Estrutura das tabelas
│   └── middlewares/    # Interceptadores (auth, errors)
```

## 🎯 Pontos-Chave para Apresentação

### 1. **Segurança**
- Senhas criptografadas com bcrypt
- Tokens JWT com expiração
- Rotas protegidas no frontend e backend
- Validação de dados em todas as camadas

### 2. **Arquitetura em Camadas**
```
Rotas → Controllers → Services → Repositories → Database
```
- **Separation of Concerns**: Cada camada tem sua responsabilidade
- **Facilita testes**: Pode mockar qualquer camada
- **Manutenibilidade**: Mudanças isoladas

### 3. **Fluxo de Erro**
```javascript
// Backend
try {
  // operação
} catch (error) {
  // errorHandler middleware captura
  return res.status(400).json({ error: error.message })
}

// Frontend
try {
  // chamada API
} catch (error) {
  // Mostra ErrorAlert com mensagem
  setError(error.response?.data?.error || 'Erro genérico')
}
```

## 🚀 Como Executar e Testar

### 1. **Iniciar o Sistema**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

### 2. **Testar Autenticação**
```
1. Acesse http://localhost:5173/admin/agendamentos
2. Será redirecionado para /login
3. Use: admin@coleta.com / admin123
4. Token é salvo e você acessa a área admin
```

### 3. **Verificar Token**
```javascript
// No console do navegador
localStorage.getItem('token')
// Verá algo como: eyJhbGciOiJIUzI1NiIs...
```

## 📝 Dicas para Apresentação

1. **Comece pelo "Por quê?"**
   - "Sistema para facilitar coleta de recicláveis"
   - "Dois públicos: cidadãos e administradores"

2. **Mostre o fluxo visual**
   - Abra o app e navegue mostrando
   - Explique enquanto interage

3. **Destaque a segurança**
   - "Área administrativa protegida"
   - "Tokens JWT para sessão"
   - "Senhas criptografadas"

4. **Fale da arquitetura**
   - "Separação frontend/backend"
   - "API RESTful"
   - "Camadas bem definidas"

5. **Se perguntarem detalhes**
   - Tenha este roadmap aberto
   - Mostre o código específico
   - Use os diagramas acima

## 🎓 Conceitos Importantes

- **JWT (JSON Web Token)**: Token seguro para autenticação stateless
- **bcrypt**: Algoritmo para hash de senhas
- **Middleware**: Função que intercepta requisições
- **Context API**: Estado global no React
- **Protected Routes**: Componentes que verificam autenticação
- **RESTful API**: Padrão de design para APIs HTTP
- **TypeORM**: ORM para mapear objetos para tabelas SQL

---

💡 **Dica Final**: Na apresentação, foque em explicar o "fluxo" e não o "código". Mostre como o usuário interage e como o sistema responde. Os detalhes técnicos você mostra só se perguntarem!