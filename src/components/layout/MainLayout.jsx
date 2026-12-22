import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { useTheme } from '../../context/ThemeContext';

export default function MainLayout() {
  const { isDarkMode } = useTheme();  

  return (
    <div className={`app-root ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <Header />
      <main className="cp-main"><Outlet /></main>
      <Footer copyrightText="© 2026 CinemaPace. Все права защищены." />
    </div>
  );
}