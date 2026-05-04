import '../styles/Sidebar.css';

const Sidebar = ({ user, onLogout, activeTab, setActiveTab }) => {
  return (
    <div className="sidebar">
      <div className="user-info">
        <div className="avatar"></div>
        <div className="user-details">
          <div className="user-name">{user?.username || 'Пользователь'}</div>
          <div className="user-status">Онлайн</div>
        </div>
        <button className="logout-btn" onClick={onLogout}></button>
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
  );
};

export default Sidebar;
