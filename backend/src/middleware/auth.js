const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  console.log('Проверка токена:', token ? token.substring(0, 50) + '...' : 'нет');
  
  if (!token) {
    return res.status(401).json({ error: 'Токен не предоставлен' });
  }
  
  // Используем тот же секрет, что и при создании токена
  jwt.verify(token, 'secret', (err, user) => {
    if (err) {
      console.log('❌ Ошибка верификации:', err.message);
      return res.status(403).json({ error: 'Недействительный токен' });
    }
    console.log('✅ Токен валиден для:', user.username);
    req.user = user;
    next();
  });
};

module.exports = { authenticateToken };
