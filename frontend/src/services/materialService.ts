import api from './api';

export interface Material {
  id: string;
  nome: string;
  descricao?: string;
  categoria: 'organico' | 'seco' | 'eletronico' | 'outros';
  ativo: boolean;
}

export const materialService = {
  async list(): Promise<Material[]> {
    const response = await api.get<Material[]>('/materiais');
    return response.data;
  },

  async getById(id: string): Promise<Material> {
    const response = await api.get<Material>(`/materiais/${id}`);
    return response.data;
  },

  async create(data: Omit<Material, 'id' | 'ativo'>): Promise<Material> {
    const response = await api.post<{ message: string; material: Material }>('/materiais', data);
    return response.data.material;
  },

  async update(id: string, data: Partial<Material>): Promise<Material> {
    const response = await api.put<{ message: string; material: Material }>(`/materiais/${id}`, data);
    return response.data.material;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/materiais/${id}`);
  },
};