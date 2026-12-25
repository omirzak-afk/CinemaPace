import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePurchases } from '../context/PurchaseContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import { formatPrice } from '../utils/helpers';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const tabClass = ({ isActive }) =>
    isActive ? 'button button--primary' : 'button button--secondary';

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="page__title">Личный кабинет: {user?.name || 'Пользователь'}</h1>
        <Button variant="danger" onClick={() => { logout(); navigate('/login'); }}>
          Выйти
        </Button>
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        <NavLink to="/profile" end className={tabClass}>Профиль</NavLink>
        <NavLink to="/profile/orders" className={tabClass}>Заказы</NavLink>
        <NavLink to="/profile/settings" className={tabClass}>Настройки</NavLink>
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
    <div className="grid gap-3">
      <h3>Данные профиля</h3>
      <p><strong>Имя:</strong> {user?.name || 'Не указано'}</p>
      <p><strong>Email:</strong> {user?.email || 'Не указан'}</p>
      <p><strong>Город:</strong> {user?.city || 'Алматы'}</p>
    </div>
  );
}

export function ProfileOrders() {
  const { purchases, totalSpent, clearPurchases } = usePurchases();

  if (purchases.length === 0) {
    return <p className="text-secondary">У вас пока нет оформленных заказов.</p>;
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3>История заказов (Всего: {formatPrice(totalSpent)})</h3>
        <Button variant="secondary" onClick={clearPurchases}>Очистить историю</Button>
      </div>
      {purchases.map((p) => (
        <div key={p.id} className="flex justify-between gap-3 border-b border-line py-3">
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) return;
    login({ ...user, name: name.trim(), city: city.trim() });
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="mb-2">Настройки аккаунта</h3>
      <p className="page__intro">Измените данные учебного профиля.</p>
      <Input label="Имя" required value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} />
      <Input label="Город" required value={city} onChange={(e) => { setCity(e.target.value); setSaved(false); }} />
      <Button type="submit">Сохранить</Button>
      {saved && <p role="status" className="mt-3 text-green-500">Настройки сохранены</p>}
    </form>
  );
}
