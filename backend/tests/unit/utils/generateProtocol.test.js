const ProtocolGenerator = require('../../../src/utils/generateProtocol');

describe('ProtocolGenerator', () => {
  describe('generate', () => {
    it('deve gerar um protocolo no formato correto', () => {
      const protocol = ProtocolGenerator.generate();
      
      // Verifica o formato AAAA-MM-XXXXXX
      expect(protocol).toMatch(/^\d{4}-\d{2}-[A-Z0-9]{6}$/);
    });

    it('deve gerar protocolos únicos', () => {
      const protocols = new Set();
      
      // Gera 100 protocolos
      for (let i = 0; i < 100; i++) {
        protocols.add(ProtocolGenerator.generate());
      }
      
      // Verifica se todos são únicos
      expect(protocols.size).toBe(100);
    });

    it('deve usar o ano e mês atuais', () => {
      const protocol = ProtocolGenerator.generate();
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      
      expect(protocol.startsWith(`${year}-${month}-`)).toBe(true);
    });
  });
});