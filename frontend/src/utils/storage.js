const TOKEN_KEY = 'messenger_token';
const USER_KEY = 'messenger_user';

export const setToken = (token) => {
  console.log('Сохраняем токен:', token);
  localStorage.setItem(TOKEN_KEY, token);
};
export const getToken = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  console.log('Получаем токен:', token ? 'есть' : 'нет');
  return token;
};
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export const setUser = (user) => localStorage.setItem(USER_KEY, JSON.stringify(user));
export const getUser = () => {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
};
export const removeUser = () => localStorage.removeItem(USER_KEY);
