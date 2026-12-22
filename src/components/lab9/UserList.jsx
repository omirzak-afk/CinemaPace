import React from 'react';
import UserCard from './UserCard';
export default function UserList({ users, onClearSearch }) {
  if (!users || users.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#ccc' }}>
        <h3>Пользователи не найдены</h3>
        <button 
          onClick={onClearSearch}
          style={{
            marginTop: '12px',
            padding: '8px 16px',
            background: '#e50914',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Очистить поиск
        </button>
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
      gap: '20px',
      marginTop: '20px'
    }}>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}