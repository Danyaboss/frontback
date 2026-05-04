import { useState, useEffect } from 'react';

const News = ({ user }) => {
  const [news, setNews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '' });

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    const response = await fetch('http://localhost:3001/api/news', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('messenger_token')}` }
    });
    const data = await response.json();
    setNews(data);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:3001/api/news', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('messenger_token')}`
      },
      body: JSON.stringify(formData)
    });
    if (response.ok) {
      setShowForm(false);
      setFormData({ title: '', content: '' });
      loadNews();
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Удалить новость?')) {
      await fetch(`http://localhost:3001/api/news/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('messenger_token')}` }
      });
      loadNews();
    }
  };

  return (
    <div className="news-container">
      <div className="news-header">
        <h3>Новости</h3>
        <button className="create-news-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Отмена' : '+ Создать'}
        </button>
      </div>
      
      {showForm && (
        <form onSubmit={handleCreate} className="news-form">
          <input
            type="text"
            placeholder="Заголовок"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
          />
          <textarea
            placeholder="Содержание"
            value={formData.content}
            onChange={(e) => setFormData({...formData, content: e.target.value})}
            rows="4"
            required
          />
          <button type="submit">Опубликовать</button>
        </form>
      )}
      
      <div className="news-list">
        {news.length === 0 ? (
          <div className="empty-news">Нет новостей</div>
        ) : (
          news.map(item => (
            <div key={item.id} className="news-item">
              <div className="news-item-header">
                <h4>{item.title}</h4>
                {item.authorId === user?.id && (
                  <button className="delete-news-btn" onClick={() => handleDelete(item.id)}>
                    Удалить
                  </button>
                )}
              </div>
              <p>{item.content}</p>
              <small>{new Date(item.createdAt).toLocaleDateString()}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default News;
