import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

const titles = {
  '/': 'Главная',
  '/products': 'Магазин',
  '/favorites': 'Избранное',
  '/cart': 'Корзина',
  '/login': 'Вход',
  '/register': 'Регистрация',
  '/profile': 'Профиль',
  '/profile/orders': 'Заказы',
  '/profile/settings': 'Настройки',
};

export default function MainLayout() {
  const { pathname } = useLocation();

  // Новая страница открывается сверху
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    if (pathname === '/catalog') return; // у афиши свой заголовок
    const title = titles[pathname];
    document.title = title ? `${title} | CinemaPace` : 'CinemaPace';
  }, [pathname]);

  return (
    <div className="app">
      <Header />
      <main className="page"><Outlet /></main>
      <Footer copyrightText="© 2026 CinemaPace. Все права защищены." />
    </div>
  );
}
