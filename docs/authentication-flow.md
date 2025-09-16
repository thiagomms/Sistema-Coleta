# 🔐 Fluxo de Autenticação - Guia Visual

## 🎯 Resumo em 30 segundos

**O que é?** Sistema de login que protege áreas administrativas usando tokens JWT.

**Como funciona?** 
1. Usuário faz login com email/senha
2. Backend valida e retorna um token
3. Frontend salva o token
4. Token é enviado em todas requisições protegidas

## 📊 Fluxo Visual Completo

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend<br/>(React)
    participant B as Backend<br/>(Node.js)
    participant DB as Database<br/>(PostgreSQL)
    
    U->>F: 1. Digita email/senha
    F->>B: 2. POST /auth/login<br/>{email, password}
    B->>DB: 3. SELECT * FROM users<br/>WHERE email = ?
    DB-->>B: 4. Retorna dados do usuário
    B->>B: 5. Compara senha com bcrypt
    B->>B: 6. Gera token JWT
    B-->>F: 7. {token, user}
    F->>F: 8. Salva token no localStorage
    F-->>U: 9. Redireciona para /admin
```

## 🔑 Componentes Principais

### 1. **Frontend - Login Page**
```typescript
// frontend/src/pages/Login.tsx

// Quando usuário clica em "Entrar"
const handleSubmit = async (e) => {
  e.preventDefault()
  
  // Chama função do contexto
  const result = await login(email, password)
  
  if (result.success) {
    navigate('/admin/agendamentos')
  } else {
    setError(result.error)
  }
}
```

### 2. **Frontend - Auth Context**
```typescript
// frontend/src/contexts/AuthContext.tsx

const login = async (email, password) => {
  try {
    // Chama API
    const response = await authService.login(email, password)
    
    // Guarda token
    localStorage.setItem('token', response.token)
    localStorage.setItem('user', JSON.stringify(response.user))
    
    // Atualiza estado
    setIsAuthenticated(true)
    setUser(response.user)
    
    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
}
```

### 3. **Backend - Login Endpoint**
```javascript
// backend/src/controllers/AuthController.js

async login(req, res) {
  const { email, password } = req.body
  
  // 1. Busca usuário
  const user = await AuthService.authenticate(email, password)
  
  // 2. Cria token
  const token = AuthService.generateToken(user)
  
  // 3. Envia resposta
  return res.json({
    token,
    user: {
      id: user.id,
      nome: user.nome,
      email: user.email
    }
  })
}
```

### 4. **Backend - Geração do Token**
```javascript
// backend/src/services/AuthService.js

generateToken(user) {
  // Payload do token
  const payload = {
    id: user.id,
    email: user.email
  }
  
  // Cria token que expira em 24h
  return jwt.sign(payload, 'seu-secret-aqui', {
    expiresIn: '24h'
  })
}
```

## 🛡️ Como as Rotas são Protegidas?

### Frontend - Protected Route
```typescript
// frontend/src/components/ProtectedRoute.tsx

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  
  // Não tem token? Vai pro login!
  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }
  
  // Tem token? Pode passar!
  return children
}
```

### Backend - Auth Middleware
```javascript
// backend/src/middlewares/authMiddleware.js

function authMiddleware(req, res, next) {
  // 1. Pega token do header
  // Authorization: Bearer eyJhbGc...
  const token = req.headers.authorization?.split(' ')[1]
  
  // 2. Não tem token?
  if (!token) {
    return res.status(401).json({ 
      error: 'Token não fornecido' 
    })
  }
  
  try {
    // 3. Valida token
    const decoded = jwt.verify(token, 'seu-secret-aqui')
    
    // 4. Adiciona usuário na request
    req.user = decoded
    
    // 5. Continua!
    next()
  } catch (error) {
    return res.status(401).json({ 
      error: 'Token inválido' 
    })
  }
}
```

## 📱 Exemplo Prático de Uso

### 1. **Fazer Login**
```bash
POST http://localhost:3333/auth/login
{
  "email": "admin@coleta.com",
  "password": "admin123"
}

# Resposta
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "nome": "Administrador",
    "email": "admin@coleta.com"
  }
}
```

### 2. **Usar Token em Requisição Protegida**
```bash
GET http://localhost:3333/admin/agendamentos
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# ✅ Retorna lista de agendamentos
```

### 3. **Sem Token = Erro 401**
```bash
GET http://localhost:3333/admin/agendamentos
# Sem header Authorization

# ❌ Resposta: 401 Unauthorized
{
  "error": "Token não fornecido"
}
```

## 🎨 Fluxo Visual no App

### 1. Usuário Não Autenticado
```
Tenta acessar: /admin/agendamentos
                    ↓
             ProtectedRoute
                    ↓
            isAuthenticated? ❌
                    ↓
            Redireciona → /login
                    ↓
         Mostra: "AUTENTICAÇÃO NECESSÁRIA"
```

### 2. Processo de Login
```
     Login Form → Digita credenciais
           ↓
     Submit → authService.login()
           ↓
     Backend valida → Retorna token
           ↓
     Salva token → localStorage
           ↓
     Atualiza estado → isAuthenticated ✅
           ↓
     Redireciona → /admin/agendamentos
```

### 3. Requisições Autenticadas
```
Frontend faz requisição
         ↓
Axios interceptor adiciona token
         ↓
Backend recebe com Authorization header
         ↓
Middleware valida token
         ↓
Token válido? ✅ Processa requisição
Token inválido? ❌ Retorna 401
```

## 💡 Perguntas Comuns em Entrevistas

### "Como você garante a segurança?"
- Senhas hasheadas com bcrypt (nunca em texto puro)
- Tokens JWT com expiração
- HTTPS em produção (evita interceptação)
- Secrets em variáveis de ambiente

### "Por que JWT?"
- **Stateless**: Servidor não precisa guardar sessões
- **Escalável**: Funciona com múltiplos servidores
- **Seguro**: Assinado digitalmente
- **Flexível**: Pode incluir dados no payload

### "E se o token for roubado?"
- Tokens expiram (24h neste caso)
- Podemos implementar refresh tokens
- Logout invalida o token no frontend
- Em produção: HTTPS obrigatório

### "Como funciona o logout?"
```javascript
// Frontend
const logout = () => {
  // Remove do localStorage
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  
  // Atualiza estado
  setIsAuthenticated(false)
  setUser(null)
}
```

## 📚 Estrutura de Arquivos

```
AUTENTICAÇÃO
├── Frontend
│   ├── pages/Login.tsx           → Tela de login
│   ├── contexts/AuthContext.tsx  → Estado global de auth
│   ├── services/authService.ts   → Chamadas API
│   ├── services/api.ts           → Axios com interceptors
│   └── components/ProtectedRoute → Proteção de rotas
│
└── Backend
    ├── routes/authRoutes.js      → POST /auth/login
    ├── controllers/AuthController → Lógica do endpoint
    ├── services/AuthService.js   → Regras de negócio
    ├── middlewares/authMiddleware → Validação do token
    └── models/User.js            → Estrutura do usuário
```

## 🚀 Testando na Prática

### 1. Abra o Console do Navegador (F12)
```javascript
// Ver se está logado
localStorage.getItem('token')

// Ver dados do usuário
JSON.parse(localStorage.getItem('user'))

// Fazer logout manual
localStorage.clear()
location.reload()
```

### 2. Use o Postman/Insomnia
- Importe a collection
- Teste login
- Copie o token
- Use em outras requisições

### 3. Veja os Logs do Backend
```javascript
// backend/src/middlewares/authMiddleware.js
console.log('Token recebido:', token)
console.log('Usuário decodificado:', decoded)
```

---

## 🎯 Resumo para Apresentação

**"Como funciona a autenticação?"**

1. **Login**: Usuário envia credenciais → Backend valida → Retorna token JWT

2. **Armazenamento**: Frontend guarda token no localStorage

3. **Uso**: Toda requisição protegida envia o token no header

4. **Validação**: Backend verifica token em cada requisição

5. **Proteção**: Rotas admin só acessíveis com token válido

**Simples assim!** 🚀

---

## 🗺️ Mapa de Arquivos da Autenticação

```mermaid
graph TD
    subgraph "📁 Frontend - Onde está o código"
        A[fa:fa-file frontend/src/pages/Login.tsx<br/>Formulário de login]
        B[fa:fa-file frontend/src/contexts/AuthContext.tsx<br/>Estado global de auth]
        C[fa:fa-file frontend/src/services/authService.ts<br/>Chamadas API de auth]
        D[fa:fa-file frontend/src/services/api.ts<br/>Configuração Axios + Token]
        E[fa:fa-file frontend/src/components/ProtectedRoute.tsx<br/>Proteção de rotas]
    end
    
    subgraph "📁 Backend - Onde está o código"
        F[fa:fa-file backend/src/routes/authRoutes.js<br/>POST /auth/login]
        G[fa:fa-file backend/src/controllers/AuthController.js<br/>Lógica do login]
        H[fa:fa-file backend/src/services/AuthService.js<br/>JWT + Validação]
        I[fa:fa-file backend/src/middlewares/authMiddleware.js<br/>Verificação token]
        J[fa:fa-file backend/src/models/User.js<br/>Modelo do usuário]
    end
    
    A -->|usa| B
    B -->|chama| C
    C -->|via| D
    E -->|verifica| B
    
    F -->|direciona| G
    G -->|usa| H
    I -->|valida com| H
    H -->|busca| J
    
    style A fill:#e3f2fd
    style B fill:#e3f2fd
    style C fill:#e3f2fd
    style D fill:#e3f2fd
    style E fill:#e3f2fd
    style F fill:#fff3e0
    style G fill:#fff3e0
    style H fill:#fff3e0
    style I fill:#fff3e0
    style J fill:#fff3e0
```