const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const router = express.Router();

let users = [];

router.post('/register', async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Пароли не совпадают' });
    }
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      return res.status(400).json({ error: 'Пользователь уже существует' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: users.length + 1,
      username,
      email: email || `${username}@example.com`,
      password: hashedPassword,
      bio: ''
    };
    users.push(newUser);
    const token = jwt.sign({ id: newUser.id, username, email: newUser.email }, 'secret');
    res.json({ token, user: { id: newUser.id, username, email: newUser.email, bio: '' } });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка регистрации' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user) return res.status(401).json({ error: 'Неверные данные' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Неверные данные' });
    const token = jwt.sign({ id: user.id, username: user.username, email: user.email }, 'secret');
    res.json({ token, user: { id: user.id, username: user.username, email: user.email, bio: user.bio || '' } });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка входа' });
  }
});

router.get('/profile', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Нет токена' });
  try {
    const decoded = jwt.verify(token, 'secret');
    const user = users.find(u => u.id === decoded.id);
    if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
    res.json({ id: user.id, username: user.username, email: user.email, bio: user.bio || '' });
  } catch (error) {
    res.status(401).json({ error: 'Недействительный токен' });
  }
});

router.put('/profile', (req, res) => {
  console.log('��� PUT /api/auth/profile вызван');
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Нет токена' });
  try {
    const decoded = jwt.verify(token, 'secret');
    const user = users.find(u => u.id === decoded.id);
    if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
    const { username, email, bio } = req.body;
    if (username) user.username = username;
    if (email) user.email = email;
    if (bio !== undefined) user.bio = bio;
    console.log('✅ Профиль обновлён:', user.username);
    res.json({ id: user.id, username: user.username, email: user.email, bio: user.bio });
  } catch (error) {
    res.status(401).json({ error: 'Недействительный токен' });
  }
});

module.exports = router;
