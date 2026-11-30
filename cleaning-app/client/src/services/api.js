import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Submit a free quote request to POST /api/quotes
 */
export const submitQuoteRequest = async (quoteData) => {
  const response = await api.post('/quotes', quoteData);
  return response.data;
};

/**
 * Submit a general contact inquiry to POST /api/contacts
 */
export const submitContactMessage = async (contactData) => {
  const response = await api.post('/contacts', contactData);
  return response.data;
};

/**
 * Check backend health and database connection status
 */
export const checkApiHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
