import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { validateEmail } from '../utils/helpers';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!validateEmail(email)) nextErrors.email = 'Введите корректный email';
    if (password.length < 6) nextErrors.password = 'Пароль должен содержать минимум 6 символов';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      login({
        name: email.split('@')[0],
        email,
        city: 'Алматы',
      });
      navigate(location.state?.from || '/profile', { replace: true });
    }
  };

  return (
    <Card className="mx-auto my-5 max-w-110">
      <h1 className="mb-3 text-2xl">Вход в аккаунт</h1>
      <p className="page__intro">Учебный вход: используйте тестовый email и пароль.</p>
      <form onSubmit={handleSubmit} noValidate>
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
        <Input label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        <Button type="submit" className="w-full">Войти</Button>
        <Button variant="secondary" className="mt-3 w-full" onClick={() => { setEmail(''); setPassword(''); setErrors({}); }}>Сбросить</Button>
      </form>
      <p className="mt-4 text-sm text-secondary">
        Нет аккаунта? <Link to="/register" className="font-bold text-accent">Зарегистрироваться</Link>
      </p>
    </Card>
  );
}