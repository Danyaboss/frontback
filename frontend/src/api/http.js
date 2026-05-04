const API_URL = 'http://localhost:3001/api';

export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('messenger_token');
  
  console.log('Запрос к:', endpoint, 'Токен:', token ? 'есть' : 'нет');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
  
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Ошибка запроса');
  }
  
  return data;
};
