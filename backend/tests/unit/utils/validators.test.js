const Validators = require('../../../src/utils/validators');

describe('Validators', () => {
  describe('isValidScheduleDate', () => {
    it('deve retornar true para data 2 dias úteis no futuro', () => {
      const hoje = new Date();
      const dataFutura = new Date(hoje);
      
      // Avança para próxima segunda-feira se for fim de semana
      while (dataFutura.getDay() === 0 || dataFutura.getDay() === 6) {
        dataFutura.setDate(dataFutura.getDate() + 1);
      }
      
      // Adiciona 2 dias úteis
      let diasUteisAdicionados = 0;
      while (diasUteisAdicionados < 2) {
        dataFutura.setDate(dataFutura.getDate() + 1);
        if (dataFutura.getDay() !== 0 && dataFutura.getDay() !== 6) {
          diasUteisAdicionados++;
        }
      }
      
      expect(Validators.isValidScheduleDate(dataFutura)).toBe(true);
    });

    it('deve retornar false para data de hoje', () => {
      const hoje = new Date();
      expect(Validators.isValidScheduleDate(hoje)).toBe(false);
    });

    it('deve retornar false para data de amanhã', () => {
      const amanha = new Date();
      amanha.setDate(amanha.getDate() + 1);
      expect(Validators.isValidScheduleDate(amanha)).toBe(false);
    });

    it('deve retornar false para data no passado', () => {
      const passado = new Date();
      passado.setDate(passado.getDate() - 5);
      expect(Validators.isValidScheduleDate(passado)).toBe(false);
    });
  });

  describe('isValidPhone', () => {
    it('deve aceitar telefone com 10 dígitos', () => {
      expect(Validators.isValidPhone('1133334444')).toBe(true);
      expect(Validators.isValidPhone('(11) 3333-4444')).toBe(true);
    });

    it('deve aceitar celular com 11 dígitos', () => {
      expect(Validators.isValidPhone('11999998888')).toBe(true);
      expect(Validators.isValidPhone('(11) 99999-8888')).toBe(true);
    });

    it('deve rejeitar números com quantidade incorreta de dígitos', () => {
      expect(Validators.isValidPhone('123456789')).toBe(false);
      expect(Validators.isValidPhone('123456789012')).toBe(false);
    });

    it('deve rejeitar strings vazias ou inválidas', () => {
      expect(Validators.isValidPhone('')).toBe(false);
      expect(Validators.isValidPhone('abcdefghij')).toBe(false);
    });
  });

  describe('isValidEmail', () => {
    it('deve aceitar emails válidos', () => {
      expect(Validators.isValidEmail('teste@exemplo.com')).toBe(true);
      expect(Validators.isValidEmail('usuario.nome@empresa.com.br')).toBe(true);
      expect(Validators.isValidEmail('email+tag@dominio.co')).toBe(true);
    });

    it('deve rejeitar emails inválidos', () => {
      expect(Validators.isValidEmail('invalido')).toBe(false);
      expect(Validators.isValidEmail('@exemplo.com')).toBe(false);
      expect(Validators.isValidEmail('usuario@')).toBe(false);
      expect(Validators.isValidEmail('usuario@exemplo')).toBe(false);
      expect(Validators.isValidEmail('usuario exemplo@com')).toBe(false);
    });
  });
});