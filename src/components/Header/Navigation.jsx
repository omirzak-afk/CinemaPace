import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useAuth } from '../../context/AuthContext';

export default function Navigation() {
  const { totalCount } = useCart();
  const { favoritesCount } = useFavorites();
  const { user, isAuthenticated } = useAuth();

  return (
    <nav className="header-nav" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'cat-btn active' : 'cat-btn')}>
        Главная
      </NavLink>
      <NavLink to="/products" className={({ isActive }) => (isActive ? 'cat-btn active' : 'cat-btn')}>
        Каталог
      </NavLink>
      <NavLink to="/favorites" className={({ isActive }) => (isActive ? 'cat-btn active' : 'cat-btn')}>
        Избранное ({favoritesCount})
      </NavLink>
      <NavLink to="/cart" className={({ isActive }) => (isActive ? 'cat-btn active' : 'cat-btn')}>
        Корзина ({totalCount})
      </NavLink>
      {isAuthenticated ? (
        <NavLink to="/profile" className={({ isActive }) => (isActive ? 'cat-btn active' : 'cat-btn')}>
          👤 {user?.name || 'Профиль'}
        </NavLink>
      ) : (
        <NavLink to="/login" className={({ isActive }) => (isActive ? 'cat-btn active' : 'cat-btn')}>
          Войти
        </NavLink>
      )}
    </nav>
  );
}