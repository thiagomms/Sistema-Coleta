# ✏️ Desenhos para Quadro Branco

## 1️⃣ O Sistema em 30 Segundos

```
   CIDADÃO                    ADMIN
      |                         |
      v                         v
  [ PEDIR ]                [ LOGIN ]
      |                         |
      v                         v
  [RECEBER]               [GERENCIAR]
  PROTOCOLO                PEDIDOS
```

## 2️⃣ Analogia iFood (Desenho Básico)

```
🏠 ──────> 📱 ──────> 🏢
Casa       App       Restaurante

"Quero     "Pedido   "Preparar
 comida"    #123"     entrega"
```

## 3️⃣ Fluxo Completo (Para Desenhar)

```
        [INÍCIO]
           |
     Tem reciclável?
           |
    ┌──────┴──────┐
    │   CIDADÃO   │
    └──────┬──────┘
           ↓
    ┌─────────────┐
    │ 1. Materials│ ← Papel, Vidro
    │ 2. Endereço │ ← Rua, Número
    │ 3. Data     │ ← Quinta-feira
    └──────┬──────┘
           ↓
      [PROTOCOLO]
        #12345
           
    ┌──────┴──────┐
    │    ADMIN    │
    └──────┬──────┘
           ↓
      Faz login
           ↓
    Vê todos pedidos
           ↓
    Manda caminhão
           ↓
        [FIM]
```

## 4️⃣ Arquitetura (Versão Quadro)

```
┌─────────────────────────┐
│      NAVEGADOR          │
│   (O que user vê)       │
└───────────┬─────────────┘
            │ 
            ↓ API
┌─────────────────────────┐
│      SERVIDOR           │
│   (Regras negócio)      │
└───────────┬─────────────┘
            │
            ↓ SQL
┌─────────────────────────┐
│    BANCO DE DADOS       │
│    (Guarda tudo)        │
└─────────────────────────┘
```

## 5️⃣ Segurança (Super Simples)

```
SEM LOGIN:              COM LOGIN:
                       
   USER                    ADMIN
    |                       |
    X ← "Não entra"        ✓ ← "Pode entrar"
    |                       |
[ADMIN]                 [ADMIN]
```

## 6️⃣ Testes = Cliente Secreto

```
MANUAL:                 AUTOMÁTICO:
                       
  😊 → 🍕 → ⏰           🤖 → 🍕 → ⚡
Pessoa  Pizza  30min    Robô  Pizza  1min

"Demora e cansa"        "Rápido e não cansa"
```

## 7️⃣ Números que Impressionam

```
ANTES:                  DEPOIS:
█████████████ 15 bugs   ██ 2 bugs
8 horas teste           30 min teste
0% automação            85% automação
```

## 8️⃣ A História em 3 Quadros

```
┌────────┐  ┌────────┐  ┌────────┐
│   1    │  │   2    │  │   3    │
│  🏠→📱 │  │ 📱→#️⃣  │  │ 👤→🚛 │
│        │  │        │  │        │
│ "Pede" │  │"Número"│  │"Busca" │
└────────┘  └────────┘  └────────┘
```

## 9️⃣ Se Só Tiver 1 Minuto

```
         É UM IFOOD
             DE
        RECICLAGEM
        
    Pede → Protocolo → Busca
        
         FUNCIONA!
```

## 🎯 Dicas para Desenhar

1. **Use cores** (se tiver):
   - Verde = Sucesso/Cidadão
   - Azul = Admin/Sistema
   - Vermelho = Segurança/Erro

2. **Faça grande e claro**

3. **Use emojis/símbolos**:
   - 🏠 = Casa
   - 📱 = App/Site
   - 🏢 = Prefeitura
   - 🚛 = Caminhão
   - 🔐 = Segurança
   - ✅ = Funciona

4. **Comece simples, adicione detalhes se perguntarem**

## 💡 Truque Final

Se perguntar algo que você não sabe desenhar:

```
"Ótima pergunta! Isso aqui..."

        [?] ───→ [SISTEMA] ───→ [✓]
         |          |             |
      Pergunta   Processa     Responde

"...é exatamente o que nosso sistema faz!"
```

(E explique com a analogia do restaurante)