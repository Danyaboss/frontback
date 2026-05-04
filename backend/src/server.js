const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: 'http://localhost:5173' } });

app.use(cors());
app.use(express.json());

const { authenticateToken } = require('./middleware/auth');

// API роуты
app.use('/api/auth', require('./api/auth'));
app.use('/api/messages', authenticateToken, require('./api/messages'));
app.use('/api/news', authenticateToken, require('./api/news'));
app.use('/api/chats', authenticateToken, require('./api/chats'));

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
});
