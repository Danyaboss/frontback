const express = require('express');
const router = express.Router();

// Хранилище чатов (в памяти)
let chats = [
  {
    id: 1,
    name: 'Общий чат',
    type: 'public',
    creatorId: 1,
    createdAt: new Date().toISOString(),
    users: [1, 2],
    messages: []
  }
];

// Получить все чаты пользователя
router.get('/', (req, res) => {
  const userChats = chats.filter(chat => chat.users.includes(req.user.id));
  res.json(userChats);
});

// Создать чат
router.post('/', (req, res) => {
  const { name, userIds } = req.body;
  
  const newChat = {
    id: Date.now(),
    name: name || 'Новый чат',
    type: 'private',
    creatorId: req.user.id,
    createdAt: new Date().toISOString(),
    users: [req.user.id, ...(userIds || [])],
    messages: []
  };
  
  chats.push(newChat);
  res.status(201).json(newChat);
});

// Удалить чат (только создатель)
router.delete('/:id', (req, res) => {
  const chatId = parseInt(req.params.id);
  const chat = chats.find(c => c.id === chatId);
  
  if (!chat) {
    return res.status(404).json({ error: 'Чат не найден' });
  }
  
  if (chat.creatorId !== req.user.id) {
    return res.status(403).json({ error: 'Нет прав на удаление чата' });
  }
  
  chats = chats.filter(c => c.id !== chatId);
  res.json({ message: 'Чат удалён' });
});

// Получить сообщения чата
router.get('/:id/messages', (req, res) => {
  const chatId = parseInt(req.params.id);
  const chat = chats.find(c => c.id === chatId);
  
  if (!chat) {
    return res.status(404).json({ error: 'Чат не найден' });
  }
  
  res.json(chat.messages || []);
});

// Отправить сообщение в чат
router.post('/:id/messages', (req, res) => {
  const chatId = parseInt(req.params.id);
  const { text } = req.body;
  const chat = chats.find(c => c.id === chatId);
  
  if (!chat) {
    return res.status(404).json({ error: 'Чат не найден' });
  }
  
  const message = {
    id: Date.now(),
    text,
    senderId: req.user.id,
    senderName: req.user.username,
    createdAt: new Date().toISOString()
  };
  
  if (!chat.messages) chat.messages = [];
  chat.messages.push(message);
  
  res.status(201).json(message);
});

module.exports = router;
