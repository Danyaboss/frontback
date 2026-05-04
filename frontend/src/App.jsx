import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import Login from './components/Login';
import Chat from './components/Chat';
import Profile from './components/Profile';
import News from './components/News';
import './styles/global.css';
import './styles/App.css';
import "./styles/Sidebar.css";

function App() {
  const { user, loading: authLoading, register, login, logout, updateUser } = useAuth();
  const { messages, sendMessage } = useMessages(user);
  const [activeTab, setActiveTab] = useState('chats');

  if (authLoading) {
    return <div className="loading">Загрузка...</div>;
  }

  if (!user) {
    return <Login onLogin={login} onRegister={register} />;
  }

  return (
    <div className="app">
      <div className="sidebar">
        <div className="user-info">
          <div className="avatar"></div>
          <div className="user-details">
            <div className="user-name">{user.username}</div>
            <div className="user-status">Онлайн</div>
          </div>
          <button className="logout-btn" onClick={logout}>Выход</button>
        </div>
        
        <div className="nav-menu">
          <button 
            className={`nav-item ${activeTab === 'chats' ? 'active' : ''}`}
            onClick={() => setActiveTab('chats')}
          >
            <span className="nav-icon"></span>
            <span>Чаты</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'news' ? 'active' : ''}`}
            onClick={() => setActiveTab('news')}
          >
            <span className="nav-icon"></span>
            <span>Новости</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span className="nav-icon"></span>
            <span>Профиль</span>
          </button>
        </div>
      </div>
      
      {activeTab === 'chats' && (
        <Chat user={user} messages={messages} onSendMessage={sendMessage} />
      )}
      
      {activeTab === 'news' && (
        <News user={user} />
      )}
      
      {activeTab === 'profile' && (
        <Profile user={user} onUpdate={updateUser} />
      )}
    </div>
  );
}

export default App;
