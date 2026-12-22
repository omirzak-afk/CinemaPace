import React from 'react';

function UserProfile({ user }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff' }}>
      <img src={user.avatarUrl} alt={user.name} style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
      <div>
        <div style={{ fontWeight: 600, fontSize: '14px' }}>{user.name}</div>
        <div style={{ fontSize: '11px', opacity: 0.8 }}>{user.role}</div>
      </div>
    </div>
  );
}

export default UserProfile;