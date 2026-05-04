import { apiFetch } from './http';

export const register = (username, email, password, confirmPassword) => {
  return apiFetch('/auth/register', {
    method: 'POST',
    body: { username, email, password, confirmPassword }
  });
};

export const login = (username, password) => {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: { username, password }
  });
};
