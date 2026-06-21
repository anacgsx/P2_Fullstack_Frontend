import api from './api';

export const crudService = (endpoint) => ({
  async list() {
    const { data } = await api.get(endpoint);
    return data;
  },

  async create(payload) {
    const { data } = await api.post(endpoint, payload);
    return data;
  },

  async update(id, payload) {
    const { data } = await api.put(`${endpoint}/${id}`, payload);
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`${endpoint}/${id}`);
    return data;
  }
});
