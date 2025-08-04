/**
 * Classe com métodos de validação
 */
class Validators {
  /**
   * Valida se a data sugerida é pelo menos 2 dias úteis após a data atual
   * @param {Date} dataSugerida - Data a ser validada
   * @returns {boolean} True se válida, false caso contrário
   */
  static isValidScheduleDate(dataSugerida) {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    
    const dataAgendamento = new Date(dataSugerida);
    dataAgendamento.setHours(0, 0, 0, 0);
    
    // Calcula dias úteis entre as datas
    let diasUteis = 0;
    const dataTemp = new Date(hoje);
    
    while (dataTemp < dataAgendamento) {
      dataTemp.setDate(dataTemp.getDate() + 1);
      const diaSemana = dataTemp.getDay();
      
      // 0 = domingo, 6 = sábado
      if (diaSemana !== 0 && diaSemana !== 6) {
        diasUteis++;
      }
    }
    
    return diasUteis >= 2;
  }

  /**
   * Valida formato de telefone brasileiro
   * @param {string} telefone - Telefone a ser validado
   * @returns {boolean} True se válido, false caso contrário
   */
  static isValidPhone(telefone) {
    // Remove caracteres não numéricos
    const phoneNumbers = telefone.replace(/\D/g, '');
    
    // Verifica se tem 10 ou 11 dígitos (com DDD)
    return phoneNumbers.length === 10 || phoneNumbers.length === 11;
  }

  /**
   * Valida formato de email
   * @param {string} email - Email a ser validado
   * @returns {boolean} True se válido, false caso contrário
   */
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

module.exports = Validators;