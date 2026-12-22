import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePurchases } from '../context/PurchaseContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { formatPrice } from '../utils/helpers';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const tabStyle = ({ isActive }) => ({
    padding: '8px 16px',
    borderRadius: '6px',
    textDecoration: 'none',
    color: '#fff',
    background: isActive ? '#e50914' : '#2a2a2a',
    fontWeight: isActive ? 'bold' : 'normal',
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <h1>Личный кабинет: {user?.name || 'Пользователь'}</h1>
        <Button variant="danger" onClick={() => { logout(); navigate('/login'); }}>
          Выйти
        </Button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <NavLink to="/profile" end style={tabStyle}>Профиль</NavLink>
        <NavLink to="/profile/orders" style={tabStyle}>Заказы</NavLink>
        <NavLink to="/profile/settings" style={tabStyle}>Настройки</NavLink>
      </div>

      <Card>
        <Outlet />
      </Card>
    </div>
  );
}

export function ProfileOverview() {
  const { user } = useAuth();
  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Данные профиля</h3>
      <p><strong>Имя:</strong> {user?.name || 'Не указано'}</p>
      <p><strong>Email:</strong> {user?.email || 'Не указан'}</p>
      <p><strong>Город:</strong> {user?.city || 'Алматы'}</p>
    </div>
  );
}

export function ProfileOrders() {
  const { purchases, totalSpent, clearPurchases } = usePurchases();

  if (purchases.length === 0) {
    return <p style={{ color: '#aaa' }}>У вас пока нет оформленных заказов.</p>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <h3 style={{ margin: 0 }}>История заказов (Всего: {formatPrice(totalSpent)})</h3>
        <Button variant="secondary" onClick={clearPurchases}>Очистить историю</Button>
      </div>
      {purchases.map((p) => (
        <div key={p.id} style={{ padding: '12px 0', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between' }}>
          <span><strong>{p.title}</strong> × {p.quantity} ({p.date})</span>
          <strong>{formatPrice(p.total)}</strong>
        </div>
      ))}
    </div>
  );
}

export function ProfileSettings() {
  const { user, login } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [city, setCity] = useState(user?.city || 'Алматы');
  const [saved, setSaved] = useState(false);
  return <form onSubmit={e => { e.preventDefault(); if (!name.trim() || !city.trim()) return; login({ ...user, name: name.trim(), city: city.trim() }); setSaved(true); }}>
    <h3>Настройки аккаунта</h3>
    <p className="cp-intro">Измените данные учебного профиля.</p>
    <label>Имя<input required value={name} onChange={e => {setName(e.target.value); setSaved(false);}} /></label>
    <label>Город<input required value={city} onChange={e => {setCity(e.target.value); setSaved(false);}} /></label>
    <Button type="submit">Сохранить</Button>{saved && <p role="status">Настройки сохранены</p>}
  </form>;
}
