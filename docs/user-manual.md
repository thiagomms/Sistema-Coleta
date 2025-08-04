# Manual do Usuário - Sistema de Coleta de Recicláveis

## 🏠 Para Cidadãos

### Como agendar uma coleta?

1. **Acesse o sistema**
   - Digite `http://localhost:5173` no seu navegador
   - Você verá a página inicial do sistema

2. **Inicie o agendamento**
   - Clique no botão verde "Agendar Coleta"

3. **Preencha seus dados**
   - **Nome completo**: Seu nome completo
   - **Telefone**: Número com DDD (11 dígitos)
   - **Email**: Seu email (opcional, mas recomendado)

4. **Informe o endereço**
   - **Rua**: Nome da rua ou avenida
   - **Número**: Número da residência
   - **Bairro**: Nome do bairro
   - **Cidade**: Nome da cidade

5. **Escolha a data**
   - Clique no calendário
   - Selecione uma data futura (não pode ser hoje ou datas passadas)

6. **Selecione os materiais**
   - Clique em "Tipos de materiais"
   - Marque todos os materiais que deseja descartar:
     - ✓ Papel
     - ✓ Plástico
     - ✓ Vidro
     - ✓ Metal
   - Clique fora da lista quando terminar

7. **Confirme o agendamento**
   - Revise todos os dados
   - Clique em "Confirmar Agendamento"

8. **Guarde seu protocolo**
   - Anote o número do protocolo (Ex: 2025-01-ABC123)
   - Use este número para consultar seu agendamento

### Como consultar meu agendamento?

1. Acesse a página de consulta
2. Digite seu protocolo
3. Clique em "Consultar"
4. Veja os detalhes e status da coleta

### Dúvidas Frequentes

**P: Posso agendar para o mesmo dia?**  
R: Não, o agendamento deve ser feito com pelo menos 1 dia de antecedência.

**P: Quantos materiais posso selecionar?**  
R: Você deve selecionar pelo menos 1 material, mas pode selecionar todos.

**P: Perdi meu protocolo, o que fazer?**  
R: Entre em contato com o suporte informando seu nome e data do agendamento.

---

## 👨‍💼 Para Administradores

### Como fazer login?

1. Acesse `http://localhost:5173/login`
2. Digite suas credenciais:
   - Email: admin@coletareciclaveis.com
   - Senha: admin123
3. Clique em "Login"

### Como gerenciar agendamentos?

#### Visualizar lista
Após o login, você verá automaticamente a lista de todos os agendamentos.

#### Filtrar agendamentos
- **Por nome**: Digite o nome no campo de busca
- **Por data**: Selecione a data no calendário
- **Por status**: Escolha o status no menu dropdown

#### Ver detalhes
1. Clique no botão "Ver Detalhes" ao lado do agendamento
2. Visualize todas as informações:
   - Dados do solicitante
   - Endereço completo
   - Materiais selecionados
   - Status atual

#### Atualizar status
1. Na página de detalhes, localize "Status do Agendamento"
2. Selecione o novo status:
   - **Pendente**: Aguardando processamento
   - **Agendado**: Confirmado para coleta
   - **Em Processamento**: Coleta em andamento
   - **Concluído**: Coleta realizada
   - **Cancelado**: Coleta cancelada
3. Clique em "Atualizar Status"

### Como fazer logout?

Clique no botão "Sair" no canto superior direito.

---

## 🛟 Suporte

### Problemas Comuns

**Erro ao agendar**
- Verifique se todos os campos obrigatórios estão preenchidos
- Confirme se a data é futura
- Certifique-se de selecionar ao menos um material

**Não consigo fazer login**
- Verifique se digitou o email e senha corretamente
- Confirme se o servidor está rodando
- Tente limpar o cache do navegador

**Sistema lento**
- Verifique sua conexão com internet
- Tente usar outro navegador
- Entre em contato com o suporte técnico

### Contato
- Email: suporte@coletareciclaveis.com
- Telefone: (11) 3000-0000
- Horário: Segunda a Sexta, 8h às 18h

---
