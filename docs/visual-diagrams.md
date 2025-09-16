# 🎨 Diagramas Visuais do Sistema

Este documento contém todos os diagramas visuais do sistema em formato Mermaid. Você pode visualizá-los em:
- GitHub (renderiza automaticamente)
- VS Code com extensão Mermaid
- [Mermaid Live Editor](https://mermaid.live/)

## 1. 🗺️ Visão Geral da Navegação

```mermaid
graph TB
    subgraph "Frontend - React"
        A[Página Inicial] --> B{Usuário}
        B -->|Cidadão| C[Formulário de Agendamento]
        B -->|Admin| D[Login]
        C --> E[Confirmação com Protocolo]
        D --> F[Dashboard Admin]
        F --> G[Lista de Agendamentos]
        G --> H[Detalhes do Agendamento]
        F --> I[Logout]
    end
    
    subgraph "Backend - Node.js"
        J[API REST]
        K[Rotas Públicas]
        L[Rotas Protegidas]
        M[Middleware Auth]
    end
    
    subgraph "Banco de Dados"
        N[(PostgreSQL)]
        O[Tabela Users]
        P[Tabela Agendamentos]
        Q[Tabela Materiais]
    end
    
    C -.->|POST /agendamentos| K
    D -.->|POST /auth/login| K
    F -.->|GET /admin/agendamentos| L
    L -.->|Verifica Token| M
    K --> J
    L --> J
    J --> N
    N --> O
    N --> P
    N --> Q
    
    style A fill:#e1f5e1
    style E fill:#c8e6c9
    style F fill:#fff3cd
    style N fill:#cfe2ff
    style M fill:#f8d7da
```

## 2. 🔐 Fluxo de Autenticação Detalhado

```mermaid
sequenceDiagram
    participant U as Usuário
    participant L as Login Page
    participant AC as AuthContext
    participant AS as AuthService
    participant API as API (Axios)
    participant BE as Backend
    participant DB as PostgreSQL
    participant LS as LocalStorage
    
    U->>L: 1. Acessa /admin
    L->>L: 2. Verifica autenticação
    L-->>U: 3. Redireciona para /login
    U->>L: 4. Digite email/senha
    U->>L: 5. Clica "Entrar"
    L->>AC: 6. handleSubmit()
    AC->>AS: 7. authService.login()
    AS->>API: 8. POST /auth/login
    API->>BE: 9. Requisição HTTP
    BE->>DB: 10. Busca usuário
    DB-->>BE: 11. Dados do usuário
    BE->>BE: 12. Valida senha (bcrypt)
    BE->>BE: 13. Gera JWT
    BE-->>API: 14. {token, user}
    API-->>AS: 15. Response
    AS-->>AC: 16. Dados
    AC->>LS: 17. Salva token
    AC->>AC: 18. setIsAuthenticated(true)
    AC-->>L: 19. {success: true}
    L-->>U: 20. Navigate to /admin
    
    Note over U,LS: Token agora é usado em todas requisições protegidas
```

## 3. 🏗️ Arquitetura em Camadas

```mermaid
graph TB
    subgraph "Frontend - Port 5173"
        A[React App]
        B[Pages/<br/>Login, AgendamentoForm, etc]
        C[Components/<br/>ProtectedRoute, ErrorAlert]
        D[Services/<br/>api.ts, authService.ts]
        E[Contexts/<br/>AuthContext]
        F[Types/<br/>TypeScript Interfaces]
    end
    
    subgraph "Backend - Port 3333"
        G[Express Server]
        H[Routes/<br/>authRoutes, agendamentoRoutes]
        I[Controllers/<br/>AuthController, AgendamentoController]
        J[Services/<br/>AuthService, AgendamentoService]
        K[Repositories/<br/>UserRepository, AgendamentoRepository]
        L[Models/<br/>User, Agendamento, Material]
        M[Middlewares/<br/>authMiddleware, errorHandler]
    end
    
    subgraph "Database - Port 5432"
        N[(PostgreSQL)]
        O[users table]
        P[agendamentos table]
        Q[materiais table]
        R[agendamento_materiais table]
    end
    
    A --> B
    B --> C
    B --> E
    C --> E
    E --> D
    D -.->|HTTP/Axios| G
    G --> H
    H --> M
    M --> I
    I --> J
    J --> K
    K --> L
    L --> N
    N --> O
    N --> P
    N --> Q
    N --> R
    
    style A fill:#61dafb
    style G fill:#68a063
    style N fill:#336791
```

## 4. 📅 Fluxo de Agendamento - Cidadão

```mermaid
flowchart LR
    subgraph "Fluxo de Agendamento - Cidadão"
        A[Cidadão] --> B[Acessa Site]
        B --> C[Clica Agendar Coleta]
        C --> D[Preenche Formulário]
        D --> E{Validação<br/>Frontend}
        E -->|Erro| D
        E -->|OK| F[Envia para Backend]
        F --> G{Validação<br/>Backend}
        G -->|Erro| H[Mostra Erro]
        G -->|OK| I[Salva no Banco]
        I --> J[Gera Protocolo]
        J --> K[Retorna Sucesso]
        K --> L[Tela de Confirmação]
        L --> M[Mostra Protocolo]
    end
    
    style A fill:#e3f2fd
    style M fill:#c8e6c9
    style H fill:#ffcdd2
```

## 5. 💻 Mapa de Tecnologias

```mermaid
mindmap
  root((Sistema de<br/>Coleta))
    Frontend
      React 18
        Components
        Hooks
        Context API
      TypeScript
        Type Safety
        Interfaces
      Vite
        Dev Server
        Build Tool
      Tailwind CSS
        Utility Classes
        Responsive Design
      Axios
        HTTP Client
        Interceptors
      React Router
        Navigation
        Protected Routes
    Backend
      Node.js
        Runtime
      Express.js
        Web Framework
        Middlewares
      JavaScript OO
        Classes
        Herança
      TypeORM
        Database ORM
        Migrations
      PostgreSQL
        Relational DB
        ACID
      JWT
        Authentication
        Stateless
      Bcrypt
        Password Hash
        Security
    Testing
      Jest
        Unit Tests
        Integration
      Cypress
        E2E Tests
        UI Testing
```

## 6. 🔄 Estados do Sistema

```mermaid
stateDiagram-v2
    [*] --> Home
    Home --> AgendamentoForm: Clica Agendar
    Home --> Login: Clica Admin
    
    AgendamentoForm --> Validando: Submit Form
    Validando --> AgendamentoForm: Erro
    Validando --> Processando: OK
    Processando --> Confirmacao: Sucesso
    Processando --> AgendamentoForm: Erro Backend
    Confirmacao --> Home: Voltar
    
    Login --> Autenticando: Submit Login
    Autenticando --> Login: Erro
    Autenticando --> AdminDashboard: Sucesso
    
    AdminDashboard --> ListaAgendamentos: Ver Agendamentos
    ListaAgendamentos --> DetalhesAgendamento: Clica Item
    DetalhesAgendamento --> ListaAgendamentos: Voltar
    AdminDashboard --> [*]: Logout
```

## 7. 📊 Estrutura do Banco de Dados

```mermaid
erDiagram
    USERS ||--o{ AGENDAMENTOS : "gerencia"
    AGENDAMENTOS ||--o{ AGENDAMENTO_MATERIAIS : "contém"
    MATERIAIS ||--o{ AGENDAMENTO_MATERIAIS : "incluído em"
    
    USERS {
        int id PK
        string nome
        string email UK
        string senha
        timestamp criado_em
        timestamp atualizado_em
    }
    
    AGENDAMENTOS {
        int id PK
        string protocolo UK
        string nome_completo
        string rua_endereco
        string numero_endereco
        string bairro_endereco
        string cidade_endereco
        string telefone
        string email
        date data_sugerida
        string status
        text observacoes
        int usuario_id FK
        timestamp criado_em
        timestamp atualizado_em
    }
    
    MATERIAIS {
        int id PK
        string nome
        string descricao
        timestamp criado_em
        timestamp atualizado_em
    }
    
    AGENDAMENTO_MATERIAIS {
        int agendamento_id FK
        int material_id FK
    }
```

## 8. 🚦 Fluxo de Requisições HTTP

```mermaid
graph LR
    subgraph "Cliente (Browser)"
        A[React App]
    end
    
    subgraph "Requisições Públicas"
        B[GET /materiais]
        C[POST /agendamentos]
        D[GET /agendamentos/:protocolo]
        E[POST /auth/login]
    end
    
    subgraph "Requisições Protegidas"
        F[GET /admin/agendamentos]
        G[GET /admin/agendamentos/:id]
        H[PUT /admin/agendamentos/:id]
    end
    
    subgraph "Middleware"
        I[authMiddleware]
    end
    
    A -->|Sem Token| B
    A -->|Sem Token| C
    A -->|Sem Token| D
    A -->|Sem Token| E
    A -->|Com Token| I
    I -->|Token Válido| F
    I -->|Token Válido| G
    I -->|Token Válido| H
    I -->|Token Inválido| J[401 Unauthorized]
    
    style B fill:#90EE90
    style C fill:#90EE90
    style D fill:#90EE90
    style E fill:#90EE90
    style F fill:#FFB6C1
    style G fill:#FFB6C1
    style H fill:#FFB6C1
    style I fill:#FFD700
    style J fill:#FF6347
```

## 📝 Como Usar Estes Diagramas

### Para Visualizar:

1. **No VS Code**: Instale a extensão "Markdown Preview Mermaid Support"
2. **No GitHub**: Os diagramas renderizam automaticamente
3. **Online**: Copie o código e cole em [mermaid.live](https://mermaid.live/)

### Para Apresentações:

1. **Screenshot**: Tire prints dos diagramas renderizados
2. **Export**: No Mermaid Live Editor, exporte como PNG/SVG
3. **PowerPoint**: Cole as imagens nos slides

### Legendas de Cores:

- 🟢 Verde: Rotas públicas / Sucesso
- 🔴 Vermelho: Erros / Falhas
- 🟡 Amarelo: Autenticação / Avisos
- 🔵 Azul: Componentes principais
- ⚪ Cinza: Fluxo normal

---

💡 **Dica**: Use estes diagramas para explicar o sistema de forma visual. Pessoas entendem melhor com imagens do que com código!