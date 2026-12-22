import React from 'react';
import Button from './Button';

export function Loader({ text = 'Загрузка данных...' }) {
  return <div style={{ textAlign: 'center', padding: '40px', color: '#ccc' }}>{text}</div>;
}

export function ErrorMessage({ message = 'Произошла ошибка', onRetry }) {
  return (
    <div style={{ textAlign: 'center', padding: '28px', background: '#2a1515', border: '1px solid #e50914', borderRadius: '8px' }}>
      <p style={{ color: '#ff6b6b', marginBottom: '12px' }}>{message}</p>
      {onRetry && <Button variant="primary" onClick={onRetry}>Повторить</Button>}
    </div>
  );
}

export function EmptyState({ message = 'Ничего не найдено', action }) {
  return (
    <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
      <p style={{ marginBottom: '14px' }}>{message}</p>
      {action}
    </div>
  );
}

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: '#1e1e1e', border: '1px solid #444', borderRadius: '10px', padding: '24px', maxWidth: '420px', width: '90%' }}
      >
        {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
        {children}
      </div>
    </div>
  );
}