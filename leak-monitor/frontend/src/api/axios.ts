import axios from 'axios';

// Tworzymy instancję Axiosa z bazową konfiguracją
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor: automatycznie dodaje token JWT z localStorage do każdego żądania
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor: obsługa błędów (np. wylogowanie, gdy token wygaśnie)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Jeśli serwer zwróci 401 (Unauthorized), czyścimy dane i przekierowujemy do logowania
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
