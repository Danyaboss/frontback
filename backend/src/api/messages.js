const express = require('express');
const router = express.Router();

let messages = [];

router.get('/', (req, res) => {
  console.log('GET /api/messages - пользователь:', req.user?.username);
  res.json(messages);
});

router.post('/', (req, res) => {
  const { text, receiverId } = req.body;
  console.log('POST /api/messages - от:', req.user?.username, 'текст:', text);
  
  const message = {
    id: Date.now(),
    text,
    senderId: req.user.id,
    senderName: req.user.username,
    receiverId: receiverId || null,
    time: new Date().toISOString()
  };
  messages.push(message);
  res.json(message);
});

module.exports = router;
