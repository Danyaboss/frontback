import { useState } from 'react';

const Profile = ({ user, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user.username,
    email: user.email,
    bio: user.bio || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:3001/api/auth/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('messenger_token')}`
      },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      const updatedUser = await response.json();
      onUpdate(updatedUser);
      setIsEditing(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h3>Профиль</h3>
      </div>
      <div className="profile-info">
        {!isEditing ? (
          <>
            <div className="profile-field">
              <strong>Имя пользователя</strong>
              <p>{user.username}</p>
            </div>
            <div className="profile-field">
              <strong>Email</strong>
              <p>{user.email}</p>
            </div>
            <div className="profile-field">
              <strong>О себе</strong>
              <p>{user.bio || 'Не указано'}</p>
            </div>
            <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
              Редактировать
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="profile-form">
            <input
              type="text"
              placeholder="Имя пользователя"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            <textarea
              placeholder="О себе"
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              rows="4"
            />
            <div className="profile-form-buttons">
              <button type="submit">Сохранить</button>
              <button type="button" onClick={() => setIsEditing(false)}>Отмена</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
