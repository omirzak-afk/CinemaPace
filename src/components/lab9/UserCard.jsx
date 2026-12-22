import React from 'react';
import { Link } from 'react-router-dom';

export default function UserCard({ user }) {
  return (
    <div style={{
      border: '1px solid #444',
      borderRadius: '8px',
      padding: '16px',
      background: '#1e1e1e',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '8px'
    }}>
      <div>
        <h3 style={{ margin: '0 0 4px 0', color: '#e50914' }}>{user.name}</h3>
        <p style={{ margin: '0 0 10px 0', color: '#aaa', fontSize: '0.9rem' }}>@{user.username}</p>
        <p style={{ margin: '4px 0' }}><strong>Email:</strong> {user.email}</p>
        <p style={{ margin: '4px 0' }}><strong>Телефон:</strong> {user.phone}</p>
        <p style={{ margin: '4px 0' }}><strong>Компания:</strong> {user.company?.name}</p>
      </div>

      <Link 
        to={`/users/${user.id}`} 
        style={{
          marginTop: '12px',
          padding: '8px 12px',
          background: '#333',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '4px',
          textAlign: 'center',
          fontWeight: 'bold'
        }}
      >
        Подробнее и посты →
      </Link>
    </div>
  );
}