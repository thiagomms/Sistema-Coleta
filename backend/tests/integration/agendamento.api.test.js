const request = require('supertest');
const app = require('../../src/app');

/**
 * Teste de API para agendamentos
 */
describe('Agendamento API', () => {
  describe('POST /api/agendamentos', () => {
    it('deve criar um agendamento com dados válidos', async () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 5);

      const agendamentoData = {
        nomeCompleto: 'Maria Santos',
        endereco: {
          rua: 'Rua das Flores',
          numero: '456',
          bairro: 'Jardim',
          cidade: 'São Paulo'
        },
        tiposMateriais: ['mat1', 'mat2'],
        dataSugerida: futureDate.toISOString(),
        telefone: '11988887777',
        email: 'maria@exemplo.com'
      };

      const response = await request(app)
        .post('/api/agendamentos')
        .send(agendamentoData)
        .expect('Content-Type', /json/);

      // Verifica se retornou protocolo
      expect(response.body).toHaveProperty('protocolo');
      expect(response.body.protocolo).toMatch(/^\d{4}-\d{2}-[A-Z0-9]{6}$/);
    });

    it('deve retornar erro 400 para dados inválidos', async () => {
      const invalidData = {
        nomeCompleto: '',  // Campo obrigatório vazio
        endereco: {
          rua: 'Rua Teste',
          numero: '123',
          bairro: 'Centro',
          cidade: 'São Paulo'
        },
        tiposMateriais: [],
        telefone: '11999999999'
      };

      const response = await request(app)
        .post('/api/agendamentos')
        .send(invalidData)
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Dados inválidos');
    });

    it('deve validar formato de telefone', async () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 5);

      const invalidPhoneData = {
        nomeCompleto: 'João Silva',
        endereco: {
          rua: 'Rua Teste',
          numero: '123',
          bairro: 'Centro',
          cidade: 'São Paulo'
        },
        tiposMateriais: ['mat1'],
        dataSugerida: futureDate.toISOString(),
        telefone: '123'  // Telefone inválido
      };

      const response = await request(app)
        .post('/api/agendamentos')
        .send(invalidPhoneData)
        .expect(400);

      expect(response.body.error).toBe('Dados inválidos');
      expect(response.body.details).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            msg: 'Telefone inválido'
          })
        ])
      );
    });
  });

  describe('GET /api/agendamentos/protocolo/:protocolo', () => {
    it('deve retornar 404 para protocolo inexistente', async () => {
      const response = await request(app)
        .get('/api/agendamentos/protocolo/INEXISTENTE')
        .expect(404);

      expect(response.body.error).toBeDefined();
    });
  });
});