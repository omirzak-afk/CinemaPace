import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useTheme } from '../../context/ThemeContext';

export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const { totalCount } = useCart();
  const { favoritesCount } = useFavorites();
  const { isDarkMode, toggleTheme } = useTheme();
  return <header className="cp-header">
    <div className="cp-nav">
      <Link to="/" className="cp-logo"><span>▶</span> Cinema<b>Pace</b></Link>
      <nav aria-label="Магазин" className="cp-links">
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/products">Магазин</NavLink>
        <NavLink to="/catalog">Афиша</NavLink>
        <details className="cp-labs" onClick={e => { if (e.target.closest('a')) e.currentTarget.open = false; }}><summary>Lab 8–13</summary><div>
          <Link to="/catalog">Lab 8 · Афиша</Link>
          <Link to="/lab9">Lab 9 · Оптимизация</Link>
          <Link to="/users">Lab 10 · Пользователи</Link>
          <Link to="/tasks">Lab 11 · Задачи</Link>
          <Link to="/patterns">Lab 12 · Паттерны</Link>
          <Link to="/form-builder">Lab 13 · Конструктор форм</Link>
          <Link to="/register">Форма регистрации</Link>
        </div></details>
      </nav>
      <nav aria-label="Аккаунт" className="cp-links cp-actions">
        <NavLink to="/favorites">Избранное ({favoritesCount})</NavLink>
        <NavLink to="/cart">Корзина ({totalCount})</NavLink>
        {isAuthenticated ? <><NavLink to="/profile">Профиль</NavLink><button onClick={logout}>Выйти</button></> : <NavLink to="/login">Войти</NavLink>}
        <button aria-label="Переключить тему" onClick={toggleTheme}>{isDarkMode ? '☀' : '☾'}</button>
      </nav>
    </div>
  </header>;
}
