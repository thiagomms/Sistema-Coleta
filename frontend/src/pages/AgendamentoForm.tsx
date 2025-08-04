import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Input from '../components/UI/Input';
import MultiSelect from '../components/UI/MultiSelect';
import Button from '../components/UI/Button';
import { CreateAgendamentoData } from '../types';
import { validatePhone, validateEmail, validateDate, formatPhone, generateProtocol } from '../utils/validation';
import { materialService } from '../services/materialService';
import { agendamentoService } from '../services/agendamentoService';

const AgendamentoForm: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [materiais, setMateriais] = useState<string[]>([]);
  const [loadingMateriais, setLoadingMateriais] = useState(true);
  const [formData, setFormData] = useState<CreateAgendamentoData>({
    nomeCompleto: '',
    endereco: {
      rua: '',
      numero: '',
      bairro: '',
      cidade: ''
    },
    telefone: '',
    email: '',
    tiposMaterial: [],
    dataSugerida: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Buscar materiais do backend
  useEffect(() => {
    fetchMateriais();
  }, []);

  const fetchMateriais = async () => {
    try {
      setLoadingMateriais(true);
      const data = await materialService.list();
      setMateriais(data.map(m => m.nome));
    } catch (error) {
      console.error('Erro ao buscar materiais:', error);
      // Fallback para materiais padrão se der erro
      setMateriais(['Papel', 'Plástico', 'Vidro', 'Metal', 'Eletrônicos', 'Óleo de Cozinha']);
    } finally {
      setLoadingMateriais(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    if (field === 'telefone') {
      value = formatPhone(value);
    }
    
    if (field.startsWith('endereco.')) {
      const enderecoField = field.split('.')[1];
      setFormData(prev => ({
        ...prev,
        endereco: {
          ...prev.endereco,
          [enderecoField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required fields validation
    if (!formData.nomeCompleto.trim()) {
      newErrors.nomeCompleto = 'Nome completo é obrigatório';
    }

    if (!formData.endereco.rua.trim()) {
      newErrors['endereco.rua'] = 'Rua é obrigatória';
    }

    if (!formData.endereco.numero.trim()) {
      newErrors['endereco.numero'] = 'Número é obrigatório';
    }

    if (!formData.endereco.bairro.trim()) {
      newErrors['endereco.bairro'] = 'Bairro é obrigatório';
    }

    if (!formData.endereco.cidade.trim()) {
      newErrors['endereco.cidade'] = 'Cidade é obrigatória';
    }

    if (!formData.telefone.trim()) {
      newErrors.telefone = 'Telefone é obrigatório';
    } else if (!validatePhone(formData.telefone)) {
      newErrors.telefone = 'Formato de telefone inválido. Use: (XX) XXXXX-XXXX';
    }

    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = 'Formato de e-mail inválido';
    }

    if (formData.tiposMaterial.length === 0) {
      newErrors.tiposMaterial = 'Selecione pelo menos um tipo de material';
    }

    if (!formData.dataSugerida) {
      newErrors.dataSugerida = 'Data é obrigatória';
    } else {
      const dateValidation = validateDate(formData.dataSugerida);
      if (!dateValidation.isValid) {
        newErrors.dataSugerida = dateValidation.message || 'Data inválida';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Buscar IDs dos materiais selecionados
      const materiaisData = await materialService.list();
      const tiposMateriais = materiaisData
        .filter(m => formData.tiposMaterial.includes(m.nome))
        .map(m => m.id);

      // Criar agendamento via API
      const response = await agendamentoService.create({
        nomeCompleto: formData.nomeCompleto,
        endereco: formData.endereco,
        telefone: formData.telefone,
        email: formData.email || undefined,
        tiposMateriais,
        dataSugerida: formData.dataSugerida
      });
      
      // Buscar o agendamento completo do backend para ter todos os dados
      const agendamentoCompleto = await agendamentoService.getByProtocolo(response.protocolo);
      
      // Salvar dados completos para mostrar na confirmação
      localStorage.setItem('lastAgendamento', JSON.stringify(agendamentoCompleto));
      navigate('/confirmacao');
    } catch (error) {
      console.error('Erro ao criar agendamento:', error);
      setErrors({ submit: 'Erro ao criar agendamento. Tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Agende sua coleta de recicláveis" />
      
      <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-sm rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Formulário de Agendamento
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Preencha os dados abaixo para solicitar a coleta de materiais recicláveis
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <Input
              label="Nome completo"
              type="text"
              value={formData.nomeCompleto}
              onChange={(e) => handleInputChange('nomeCompleto', e.target.value)}
              error={errors.nomeCompleto}
              placeholder="Digite seu nome completo"
            />

            <div className="space-y-4">
              <h3 className="text-base font-medium text-gray-900">Endereço completo</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Rua"
                  type="text"
                  value={formData.endereco.rua}
                  onChange={(e) => handleInputChange('endereco.rua', e.target.value)}
                  error={errors['endereco.rua']}
                  placeholder="Nome da rua"
                />
                <Input
                  label="Número"
                  type="text"
                  value={formData.endereco.numero}
                  onChange={(e) => handleInputChange('endereco.numero', e.target.value)}
                  error={errors['endereco.numero']}
                  placeholder="Número"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Bairro"
                  type="text"
                  value={formData.endereco.bairro}
                  onChange={(e) => handleInputChange('endereco.bairro', e.target.value)}
                  error={errors['endereco.bairro']}
                  placeholder="Nome do bairro"
                />
                <Input
                  label="Cidade"
                  type="text"
                  value={formData.endereco.cidade}
                  onChange={(e) => handleInputChange('endereco.cidade', e.target.value)}
                  error={errors['endereco.cidade']}
                  placeholder="Nome da cidade"
                />
              </div>
            </div>

            <Input
              label="Telefone"
              type="tel"
              value={formData.telefone}
              onChange={(e) => handleInputChange('telefone', e.target.value)}
              error={errors.telefone}
              placeholder="(XX) XXXXX-XXXX"
              maxLength={15}
            />

            <MultiSelect
              label="Tipo de material reciclável"
              options={materiais}
              value={formData.tiposMaterial}
              onChange={(selected) => {
                setFormData(prev => ({ ...prev, tiposMaterial: selected }));
                if (errors.tiposMaterial) {
                  setErrors(prev => ({ ...prev, tiposMaterial: '' }));
                }
              }}
              error={errors.tiposMaterial}
              placeholder={loadingMateriais ? "Carregando materiais..." : "Selecione os tipos de material"}
              disabled={loadingMateriais}
            />

            <Input
              label="Data sugerida para a coleta"
              type="date"
              value={formData.dataSugerida}
              onChange={(e) => handleInputChange('dataSugerida', e.target.value)}
              error={errors.dataSugerida}
              min={today}
            />

            <Input
              label="E-mail"
              type="email"
              optional
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              error={errors.email}
              placeholder="seu@email.com"
            />

            {errors.submit && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-600">{errors.submit}</p>
              </div>
            )}

            <div className="pt-4">
              <Button
                type="submit"
                loading={loading}
                className="w-full"
                size="lg"
              >
                {loading ? 'Processando...' : 'Agendar Coleta'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AgendamentoForm;