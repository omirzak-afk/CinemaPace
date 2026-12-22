import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

export default function UserDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Повторное использование useFetch для данных пользователя
  const {
    data: user,
    loading: userLoading,
    error: userError,
    refetch: refetchUser,
  } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);

  // Повторное использование useFetch для постов пользователя
  const {
    data: posts,
    loading: postsLoading,
    error: postsError,
  } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}/posts`);

  return (
    <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', color: '#fff' }}>
      <button
        onClick={() => navigate('/users')}
        style={{ padding: '8px 16px', background: '#444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '20px' }}
      >
        ← Назад к списку
      </button>

      {/* Блок информации о пользователе */}
      {userLoading && <p>Загрузка профиля...</p>}
      {userError && (
        <div style={{ color: '#ff6b6b' }}>
          <p>Ошибка загрузки пользователя: {userError}</p>
          <button onClick={refetchUser}>Повторить</button>
        </div>
      )}

      {user && !userLoading && (
        <div style={{ border: '1px solid #444', borderRadius: '8px', padding: '20px', background: '#1e1e1e', marginBottom: '30px' }}>
          <h2 style={{ color: '#e50914', marginTop: 0 }}>{user.name} (@{user.username})</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Телефон:</strong> {user.phone}</p>
          <p><strong>Веб-сайт:</strong> {user.website}</p>
          <p><strong>Компания:</strong> {user.company?.name} — <em>«{user.company?.catchPhrase}»</em></p>
          <p><strong>Город:</strong> {user.address?.city}, ул. {user.address?.street}</p>
        </div>
      )}

      {/* Блок постов пользователя */}
      <h3>Посты пользователя</h3>
      {postsLoading && <p>Загрузка постов...</p>}
      {postsError && <p style={{ color: '#ff6b6b' }}>Ошибка загрузки постов: {postsError}</p>}

      {posts && !postsLoading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {posts.map((post) => (
            <div key={post.id} style={{ border: '1px solid #333', borderRadius: '6px', padding: '14px', background: '#161616' }}>
              <h4 style={{ margin: '0 0 8px 0', textTransform: 'capitalize' }}>{post.title}</h4>
              <p style={{ margin: 0, color: '#bbb', fontSize: '0.95rem' }}>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}