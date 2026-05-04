const express = require('express');
const router = express.Router();

// Простое хранилище в памяти
let newsList = [
  {
    id: 1,
    title: "Добро пожаловать!",
    content: "Это ваш мессенджер. Здесь будут появляться новости.",
    authorId: 1,
    authorName: "System",
    createdAt: new Date().toISOString()
  }
];

// Получить все новости
router.get('/', (req, res) => {
  try {
    console.log('✅ GET /api/news');
    res.json(newsList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Создать новость
router.post('/', (req, res) => {
  try {
    console.log('✅ POST /api/news, body:', req.body);
    const { title, content } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ error: 'Заголовок и текст обязательны' });
    }
    
    const newItem = {
      id: Date.now(),
      title: title,
      content: content,
      authorId: req.user?.id || 1,
      authorName: req.user?.username || "User",
      createdAt: new Date().toISOString()
    };
    
    newsList.unshift(newItem);
    res.status(201).json(newItem);
  } catch (err) {
    console.error('❌ Ошибка POST /api/news:', err);
    res.status(500).json({ error: err.message });
  }
});

// Удалить новость
router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    console.log('✅ DELETE /api/news, id:', id);
    newsList = newsList.filter(item => item.id !== id);
    res.json({ message: 'Новость удалена' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
