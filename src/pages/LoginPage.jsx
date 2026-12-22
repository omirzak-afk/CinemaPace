import React, { useState } from 'react';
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
    if (password.length < 6) nextErrors.password = 'Пароль должен содержать минимум 6 символа';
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
    <Card style={{ maxWidth: '440px', margin: '20px auto' }}>
      <h2 style={{ marginTop: 0 }}>Вход в аккаунт</h2>
      <p className="cp-intro">Учебный вход: используйте тестовый email и пароль.</p>
      <form onSubmit={handleSubmit} noValidate>
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
        <Input label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        <Button type="submit" variant="primary" style={{ width: '100%' }}>Войти</Button>
      <Button variant="secondary" onClick={() => { setEmail(''); setPassword(''); setErrors({}); }} style={{ width: '100%', marginTop: 10 }}>Сбросить</Button>
      </form>
      <p style={{ marginTop: '14px', color: '#aaa', fontSize: '0.9rem' }}>
        Нет аккаунта? <Link to="/register" style={{ color: '#e50914' }}>Зарегистрироваться</Link>
      </p>
    </Card>
  );
}