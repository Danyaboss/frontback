import { useState, useEffect, useRef } from 'react';
import '../styles/Chat.css';

const Chat = ({ user }) => {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newChatName, setNewChatName] = useState('');
  const [error, setError] = useState(null); // Добавьте для отображения ошибок
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadChats();
  }, []);

  useEffect(() => {
    if (activeChat) {
      loadMessages(activeChat.id);
    }
  }, [activeChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadChats = async () => {
    try {
      const token = localStorage.getItem('messenger_token');
      
      // Проверка наличия токена
      if (!token) {
        setError('Токен не найден. Пожалуйста, войдите заново');
        setChats([]);
        return;
      }
      
      const response = await fetch('http://localhost:3001/api/chats', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      // Проверка статуса ответа
      if (!response.ok) {
        if (response.status === 403) {
          setError('Ошибка авторизации. Пожалуйста, войдите заново');
          // Очищаем недействительный токен
          localStorage.removeItem('messenger_token');
          // Можно перенаправить на страницу логина
          // window.location.href = '/login';
        } else {
          setError(`Ошибка загрузки чатов: ${response.status}`);
        }
        setChats([]);
        return;
      }
      
      const data = await response.json();
      
      // Убеждаемся, что data - это массив
      if (Array.isArray(data)) {
        setChats(data);
        setError(null);
        if (data.length > 0 && !activeChat) {
          setActiveChat(data[0]);
        }
      } else {
        console.error('Получены неверные данные:', data);
        setChats([]);
        setError('Получены некорректные данные от сервера');
      }
    } catch (err) {
      console.error('Ошибка при загрузке чатов:', err);
      setError('Ошибка соединения с сервером');
      setChats([]);
    }
  };

  const loadMessages = async (chatId) => {
    try {
      const token = localStorage.getItem('messenger_token');
      
      if (!token) {
        setMessages([]);
        return;
      }
      
      const response = await fetch(`http://localhost:3001/api/chats/${chatId}/messages`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) {
        if (response.status === 403) {
          console.error('Ошибка авторизации при загрузке сообщений');
          setMessages([]);
        }
        return;
      }
      
      const data = await response.json();
      
      // Убеждаемся, что data - это массив
      if (Array.isArray(data)) {
        setMessages(data);
      } else {
        setMessages([]);
      }
    } catch (err) {
      console.error('Ошибка при загрузке сообщений:', err);
      setMessages([]);
    }
  };

  const handleCreateChat = async () => {
    if (!newChatName.trim()) return;
    
    try {
      const token = localStorage.getItem('messenger_token');
      const response = await fetch('http://localhost:3001/api/chats', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: newChatName })
      });
      
      if (response.ok) {
        setNewChatName('');
        setShowCreateForm(false);
        await loadChats(); // Дожидаемся загрузки
      } else if (response.status === 403) {
        setError('Ошибка авторизации при создании чата');
      }
    } catch (err) {
      console.error('Ошибка при создании чата:', err);
      setError('Не удалось создать чат');
    }
  };

  const handleDeleteChat = async (chatId) => {
    if (!confirm('Удалить чат?')) return;
    
    try {
      const token = localStorage.getItem('messenger_token');
      await fetch(`http://localhost:3001/api/chats/${chatId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (activeChat?.id === chatId) setActiveChat(null);
      await loadChats();
    } catch (err) {
      console.error('Ошибка при удалении чата:', err);
      setError('Не удалось удалить чат');
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || !activeChat) return;
    
    try {
      const token = localStorage.getItem('messenger_token');
      const response = await fetch(`http://localhost:3001/api/chats/${activeChat.id}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text: inputText })
      });
      
      if (response.ok) {
        const newMessage = await response.json();
        setMessages([...messages, newMessage]);
        setInputText('');
      } else if (response.status === 403) {
        setError('Ошибка авторизации при отправке сообщения');
      }
    } catch (err) {
      console.error('Ошибка при отправке сообщения:', err);
      setError('Не удалось отправить сообщение');
    }
  };

  return (
    <div className="chats-container">
      {/* Отображение ошибок */}
      {error && (
        <div className="error-message" style={{
          position: 'fixed',
          top: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#ff4444',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '5px',
          zIndex: 1000
        }}>
          {error}
          <button onClick={() => setError(null)} style={{ marginLeft: '10px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
            ✕
          </button>
        </div>
      )}
      
      <div className="chats-sidebar">
        <div className="chats-header">
          <h3>Чаты</h3>
          <button className="create-chat-btn" onClick={() => setShowCreateForm(!showCreateForm)}>
            {showCreateForm ? '✕' : '+'}
          </button>
        </div>
        
        {showCreateForm && (
          <div className="create-chat-form">
            <input
              type="text"
              placeholder="Название чата"
              value={newChatName}
              onChange={(e) => setNewChatName(e.target.value)}
            />
            <button onClick={handleCreateChat}>Создать</button>
          </div>
        )}
        
        <div className="chats-list">
          {!Array.isArray(chats) || chats.length === 0 ? (
            <div className="empty-chats">Нет чатов. Нажмите + чтобы создать</div>
          ) : (
            chats.map(chat => (
              <div
                key={chat.id}
                className={`chat-item ${activeChat?.id === chat.id ? 'active' : ''}`}
                onClick={() => setActiveChat(chat)}
              >
                <div className="chat-name">{chat.name}</div>
                {chat.creatorId === user?.id && (
                  <button className="delete-chat-btn" onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteChat(chat.id);
                  }}>Удалить</button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
      
      <div className="chat-area">
        {activeChat ? (
          <>
            <div className="chat-header">
              <h3>{activeChat.name}</h3>
            </div>
            <div className="messages-list">
              {!Array.isArray(messages) || messages.length === 0 ? (
                <div className="empty-chat">Нет сообщений</div>
              ) : (
                messages.map(msg => (
                  <div key={msg.id} className={`message ${msg.senderId === user?.id ? 'own' : ''}`}>
                    <strong>{msg.senderName || (msg.senderId === user?.id ? 'Вы' : 'Пользователь')}</strong>
                    <p>{msg.text}</p>
                    <small>{new Date(msg.createdAt).toLocaleTimeString()}</small>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="chat-input">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Введите сообщение..."
              />
              <button onClick={handleSendMessage}>Отправить</button>
            </div>
          </>
        ) : (
          <div className="empty-chat">Выберите чат или создайте новый</div>
        )}
      </div>
    </div>
  );
};

export default Chat;