# Plano de Testes - Sistema de Coleta de Recicláveis

## 📋 Sumário Executivo

Este documento define a estratégia e o plano de testes para o Sistema de Agendamento de Coleta de Recicláveis, estabelecendo prioridades, cronograma e métricas de qualidade.

### Objetivos
- Garantir qualidade e confiabilidade do sistema
- Validar requisitos funcionais e não-funcionais  
- Identificar e corrigir defeitos antes da produção
- Estabelecer cobertura mínima de 80% do código

### Escopo
- **Incluído**: Funcionalidades core, API REST, interface web, integrações
- **Excluído**: Testes de infraestrutura, testes de penetração avançados

---

## 🎯 Estratégia de Testes

### Níveis de Teste

```
┌─────────────────────────────────────────────┐
│                    E2E                      │ ← Menos testes, mais lentos
├─────────────────────────────────────────────┤
│              Integração                     │ 
├─────────────────────────────────────────────┤
│                Unitário                     │ ← Mais testes, mais rápidos
└─────────────────────────────────────────────┘
```

### 1. Testes Unitários (70% do esforço)
**Objetivo**: Validar unidades individuais de código  
**Ferramentas**: Jest (Backend/Frontend)  
**Responsável**: Desenvolvedores  
**Quando**: Durante desenvolvimento (TDD)  

### 2. Testes de Integração (20% do esforço)
**Objetivo**: Validar integração entre componentes  
**Ferramentas**: Jest + Supertest  
**Responsável**: Desenvolvedores  
**Quando**: Após implementação de features  

### 3. Testes E2E (10% do esforço)
**Objetivo**: Validar fluxos completos do usuário  
**Ferramentas**: Cypress  
**Responsável**: QA/Desenvolvedores  
**Quando**: Antes de cada release  

---

## 📊 Priorização de Testes

### Matriz de Risco vs Impacto

| Funcionalidade | Risco | Impacto | Prioridade | Tipo de Teste |
|----------------|-------|---------|------------|---------------|
| Criação de Agendamento | Alto | Alto | P0 - Crítica | Unit + Integration + E2E |
| Autenticação Admin | Alto | Alto | P0 - Crítica | Unit + Integration + E2E |
| Validação de Dados | Médio | Alto | P1 - Alta | Unit + Integration |
| Listagem/Filtros | Baixo | Médio | P2 - Média | Unit + E2E |
| Atualização Status | Médio | Médio | P2 - Média | Unit + Integration |
| Consulta Protocolo | Baixo | Baixo | P3 - Baixa | Unit |

### Critérios de Priorização
- **P0**: Falha impede uso do sistema
- **P1**: Falha causa perda de dados ou segurança
- **P2**: Falha afeta experiência do usuário
- **P3**: Falha cosmética ou menor

---

## 🗓️ Cronograma de Execução

### Curto Prazo (Sprint Atual - 2 semanas)

#### Semana 1
- [ ] **Dia 1-2**: Implementar testes unitários faltantes (Services)
- [ ] **Dia 3-4**: Implementar testes de integração da API
- [ ] **Dia 5**: Executar testes E2E existentes e corrigir falhas

#### Semana 2  
- [ ] **Dia 1-2**: Testes de regressão completos
- [ ] **Dia 3**: Testes exploratórios manuais
- [ ] **Dia 4**: Correção de bugs encontrados
- [ ] **Dia 5**: Relatório de qualidade e release

### Médio Prazo (Próximas 4 semanas)
- Implementar testes de performance
- Adicionar testes de acessibilidade
- Aumentar cobertura para 90%
- Implementar testes de segurança básicos

---

## 🧪 Casos de Teste Prioritários

### TC001 - Agendamento Completo (P0)
```yaml
Objetivo: Validar fluxo completo de agendamento
Pré-condições: Sistema disponível, materiais cadastrados
Passos:
  1. Acessar página inicial
  2. Clicar em "Agendar Coleta"
  3. Preencher todos os campos válidos
  4. Selecionar materiais
  5. Confirmar agendamento
Resultado Esperado: 
  - Protocolo gerado
  - Dados salvos no banco
  - Página de confirmação exibida
Tipo: E2E
Status: Implementado ✅
```

### TC002 - Login Administrador (P0)
```yaml
Objetivo: Validar autenticação
Pré-condições: Admin cadastrado
Passos:
  1. Acessar /login
  2. Inserir credenciais válidas
  3. Clicar em Login
Resultado Esperado:
  - Token JWT gerado
  - Redirecionamento para dashboard
  - Menu admin visível
Tipo: E2E + Integration
Status: Implementado ✅
```

### TC003 - Validação de Campos (P1)
```yaml
Objetivo: Validar regras de negócio
Cenários:
  - Nome vazio
  - Telefone inválido
  - Email inválido  
  - Data passada
  - Sem materiais
Resultado Esperado: Mensagens de erro específicas
Tipo: Unit + Integration
Status: Parcialmente implementado ⚠️
```

### TC004 - Filtros de Agendamento (P2)
```yaml
Objetivo: Validar funcionalidade de filtros
Cenários:
  - Filtro por nome
  - Filtro por data
  - Filtro por status
  - Múltiplos filtros
Resultado Esperado: Lista filtrada corretamente
Tipo: E2E
Status: Implementado ✅
```

### TC005 - Atualização de Status (P2)
```yaml
Objetivo: Validar mudança de status
Pré-condições: Agendamento existente
Passos:
  1. Acessar detalhes
  2. Mudar status
  3. Salvar
Resultado Esperado: Status atualizado no banco e UI
Tipo: Integration + E2E
Status: Implementado ✅
```

---

## 📈 Métricas de Qualidade

### Cobertura de Código
- **Meta**: 80% mínimo
- **Atual**: 
  - Backend: ~65% ⚠️
  - Frontend: ~45% ⚠️
- **Ação**: Aumentar cobertura nos próximos sprints

### Defeitos por Categoria
| Categoria | Quantidade | Severidade |
|-----------|------------|------------|
| Funcional | 2 | Média |
| UI/UX | 1 | Baixa |
| Performance | 0 | - |
| Segurança | 0 | - |

### Tempo de Execução
- Testes Unitários: < 30 segundos ✅
- Testes Integração: < 2 minutos ✅
- Testes E2E: < 5 minutos ✅

---

## 🛠️ Ambiente de Testes

### Configuração
```yaml
Backend:
  - Node.js 18+
  - PostgreSQL 14 (Docker)
  - Variáveis de ambiente de teste

Frontend:
  - Chrome/Firefox últimas versões
  - Resolução: 1920x1080
  - Rede: Simulação 3G/4G

Dados:
  - Seeds específicos para teste
  - Banco isolado (test_coleta_reciclaveis)
  - Limpeza após cada suíte
```

### CI/CD Pipeline (Recomendado)
```yaml
stages:
  - lint
  - unit-tests
  - integration-tests
  - build
  - e2e-tests
  - deploy
```

---

## 🚨 Critérios de Aceitação

### Para Deploy em Produção
- [ ] Todos os testes P0 passando
- [ ] Cobertura mínima de 80%
- [ ] Zero bugs críticos
- [ ] Performance < 3s para operações
- [ ] Revisão de código aprovada
- [ ] Documentação atualizada

### Para Bloquear Release
- Falha em qualquer teste P0
- Bug de segurança identificado
- Regressão em funcionalidade core
- Cobertura abaixo de 70%

---

## 📝 Procedimentos de Teste

### 1. Execução de Testes Locais
```bash
# Backend
cd backend
npm test                 # Unitários
npm run test:integration # Integração

# Frontend  
cd frontend
npm test                 # Unitários
npm run test:e2e        # E2E
```

### 2. Relatório de Defeitos
```markdown
ID: BUG-001
Título: [Descrição breve]
Severidade: Crítica/Alta/Média/Baixa
Ambiente: Dev/Staging/Prod
Passos:
1. [Passo a passo]
Esperado: [Comportamento esperado]
Atual: [Comportamento atual]
Evidências: [Screenshots/Logs]
```

### 3. Testes de Regressão
Executar após cada correção:
1. Teste original que encontrou o bug
2. Testes relacionados à área afetada
3. Smoke tests das funcionalidades core

---

## 🎭 Testes Exploratórios

### Cenários para Exploração Manual
1. **Stress Test**: Múltiplos agendamentos simultâneos
2. **Usabilidade**: Navegação com teclado apenas
3. **Responsividade**: Diferentes dispositivos
4. **Dados extremos**: Nomes muito longos, muitos materiais
5. **Navegação**: Botão voltar, refresh, múltiplas abas

### Personas de Teste
1. **Maria, 65 anos**: Pouca experiência com tecnologia
2. **João, desenvolvedor**: Tentará quebrar o sistema
3. **Ana, mobile**: Usará apenas smartphone

---

## 📊 Relatórios e Comunicação

### Relatório Diário (Daily)
- Testes executados
- Bugs encontrados
- Impedimentos

### Relatório Semanal
- Métricas de cobertura
- Tendência de defeitos
- Riscos identificados

### Relatório de Release
- Resumo executivo
- Testes executados vs planejados
- Bugs conhecidos
- Recomendação (Go/No-Go)

---

## 🔄 Melhoria Contínua

### Lições Aprendidas
1. Implementar testes junto com o código (TDD)
2. Automatizar testes de regressão
3. Incluir testes de performance desde início
4. Documentar casos de teste complexos

### Próximos Passos
1. Implementar testes de carga
2. Adicionar testes de acessibilidade (WCAG)
3. Criar testes de segurança (OWASP)
4. Implementar mutation testing

---

## 📚 Referências
- [Jest Documentation](https://jestjs.io/)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Testing Trophy](https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications)

---

