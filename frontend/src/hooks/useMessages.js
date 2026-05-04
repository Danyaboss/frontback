import { useState, useEffect } from 'react';
import * as messagesAPI from '../api/messages';

export const useMessages = (user) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (!user) return;
    loadMessages();
  }, [user]);
  
  const loadMessages = async () => {
    try {
      const data = await messagesAPI.getMessages();
      setMessages(data);
    } catch (error) {
      console.error('Ошибка загрузки сообщений:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const sendMessage = async (text, receiverId = null) => {
    try {
      const newMessage = await messagesAPI.sendMessage(text, receiverId);
      setMessages(prev => [...prev, newMessage]);
      return newMessage;
    } catch (error) {
      console.error('Ошибка отправки сообщения:', error);
      throw error;
    }
  };
  
  return { messages, loading, sendMessage };
};
