import React from 'react';

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#1e1e1e',
          border: '1px solid #444',
          borderRadius: '10px',
          padding: '24px',
          maxWidth: '420px',
          width: '90%',
          color: '#fff',
        }}
      >
        {children}
        <div style={{ marginTop: '16px', textAlign: 'right' }}>
          <button
            onClick={onClose}
            style={{ padding: '6px 14px', background: '#444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}