const { v4: uuidv4 } = require('uuid');

/**
 * Classe utilitária para geração de protocolos
 */
class ProtocolGenerator {
  /**
   * Gera um número de protocolo único para o agendamento
   * Formato: AAAA-MM-XXXXXX
   * Onde AAAA é o ano, MM é o mês e XXXXXX é um código único
   * @returns {string} Protocolo gerado
   */
  static generate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const uniqueCode = uuidv4().slice(0, 6).toUpperCase();
    
    return `${year}-${month}-${uniqueCode}`;
  }
}

module.exports = ProtocolGenerator;