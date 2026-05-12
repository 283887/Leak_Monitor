import api from './axios';

export const authApi = {
  login: (credentials: any) => api.post('/auth/login', credentials),
  register: (userData: any) => api.post('/auth/register', userData),
};

export const leaksApi = {
  checkEmail: (email: string) => api.get(`/leaks/check?email=${email}`),
};

export const emailsApi = {
  list: () => api.get('/users/emails'),
  add: (email: string) => api.post('/users/emails', { email }),
  delete: (id: string) => api.delete(`/users/emails/${id}`),
};
