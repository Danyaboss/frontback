import { apiFetch } from './http';

export const getUsers = () => {
  return apiFetch('/users');
};