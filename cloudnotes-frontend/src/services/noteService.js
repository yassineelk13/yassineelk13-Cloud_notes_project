import api from './api';

export const noteService = {
  getAllNotes: async (userId) => {
    const response = await api.get(`/notes?userId=${userId}`);
    return response.data;
  },

  createNote: async (noteData, userId) => {
    console.log('Service - Envoi de:', noteData);
    const response = await api.post(`/notes?userId=${userId}`, noteData);
    console.log('Service - Réponse:', response.data);
    return response.data;
  },

  updateNote: async (id, noteData) => {
    const response = await api.put(`/notes/${id}`, noteData);
    return response.data;
  },

  deleteNote: async (id) => {
    const response = await api.delete(`/notes/${id}`);
    return response.data;
  },

  searchNotes: async (query, userId) => {
    const response = await api.get(`/notes/search?q=${query}&userId=${userId}`);
    return response.data;
  },

  // ← NOUVEAUX ENDPOINTS
  toggleFavorite: async (id) => {
    const response = await api.patch(`/notes/${id}/favorite`);
    return response.data;
  },

  toggleArchive: async (id) => {
    const response = await api.patch(`/notes/${id}/archive`);
    return response.data;
  },

  getFavoriteNotes: async (userId) => {
    const response = await api.get(`/notes/favorites?userId=${userId}`);
    return response.data;
  },

  getArchivedNotes: async (userId) => {
    const response = await api.get(`/notes/archived?userId=${userId}`);
    return response.data;
  },
};
