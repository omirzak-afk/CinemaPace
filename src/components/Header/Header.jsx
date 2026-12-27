import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useTheme } from '../../context/ThemeContext';

// NavLink сам сообщает, активна ли ссылка
const linkClass = ({ isActive }) =>
  isActive ? 'header__link header__link--active' : 'header__link';

export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const { totalCount } = useCart();
  const { favoritesCount } = useFavorites();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // меню на телефоне

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={() => setIsMenuOpen(false)}>
          <span className="header__logo-accent">▶</span> Cinema<span className="header__logo-accent">Pace</span>
        </Link>

        <button
          className="header__toggle"
          aria-label="Меню"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <div
          className={isMenuOpen ? 'header__menu header__menu--open' : 'header__menu'}
          onClick={() => setIsMenuOpen(false)}
        >
          <nav aria-label="Магазин" className="header__nav">
            <NavLink to="/" end className={linkClass}>Главная</NavLink>
            <NavLink to="/products" className={linkClass}>Магазин</NavLink>
            <NavLink to="/catalog" className={linkClass}>Афиша</NavLink>
          </nav>

          <nav aria-label="Аккаунт" className="header__nav header__nav--account">
            <NavLink to="/favorites" className={linkClass}>Избранное ({favoritesCount})</NavLink>
            <NavLink to="/cart" className={linkClass}>Корзина ({totalCount})</NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/profile" className={linkClass}>Профиль</NavLink>
                <button className="header__link" onClick={logout}>Выйти</button>
              </>
            ) : (
              <NavLink to="/login" className={linkClass}>Войти</NavLink>
            )}
            <button className="header__link" aria-label="Переключить тему" onClick={toggleTheme}>
              {isDarkMode ? '☀' : '☾'}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
