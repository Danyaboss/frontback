module.exports = (io) => {
    io.on('connection', (socket) => {
      console.log('✅ Пользователь подключен');
      
      socket.on('join', (userId) => {
        socket.join(`user_${userId}`);
        console.log(`📌 Пользователь ${userId} присоединился`);
      });
      
      socket.on('sendMessage', (data) => {
        io.emit('newMessage', data);
      });
      
      socket.on('disconnect', () => {
        console.log('❌ Пользователь отключен');
      });
    });
  };