import { apiFetch } from './http';

export const getMessages = () => {
  return apiFetch('/messages');
};

export const sendMessage = (text, receiverId) => {
  return apiFetch('/messages', {
    method: 'POST',
    body: { text, receiverId: receiverId || null }
  });
};
