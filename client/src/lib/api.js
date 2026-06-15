import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

// Attach Supabase token for admin requests
export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
}

// --- Content API ---
export const contentApi = {
  getPage: (pageName) => api.get(`/content/${pageName}`).then(r => r.data),

  updatePage: (pageName, sections) =>
    api.put(`/content/${pageName}`, { sections }).then(r => r.data),

  updateSection: (pageName, sectionKey, content) =>
    api.put(`/content/${pageName}/${sectionKey}`, { content }).then(r => r.data),
};

// --- Contact API ---
export const contactApi = {
  submit: (formData) => api.post('/contact', formData).then(r => r.data),
  getAll: () => api.get('/contact').then(r => r.data),
};

export default api;
