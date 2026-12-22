import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { validateEmail } from '../../utils/helpers';
import { useTheme } from '../../context/ThemeContext'; // Переключение темы

const SKILLS_OPTIONS = ['Фантастика', 'Боевики', 'Драмы', 'Комедии'];

export default function RegisterForm() {
  const { isDarkMode } = useTheme();
  const { login } = useAuth();

  // Динамические цвета под тему
  const textColor = isDarkMode ? '#ffffff' : '#111111';
  const labelColor = isDarkMode ? '#dddddd' : '#333333';
  const inputBg = isDarkMode ? '#222222' : '#ffffff';
  const inputBorder = isDarkMode ? '#444444' : '#cccccc';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    country: '',
    gender: '',
    skills: [],
    about: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setIsSubmitted(false);
    setSubmittedData(null);

    if (type === 'checkbox') {
      setFormData((prev) => {
        const updatedSkills = checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value);
        return { ...prev, skills: updatedSkills };
      });
      if (errors.skills) setErrors((prev) => ({ ...prev, skills: '' }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Имя не должно быть пустым';
    if (!validateEmail(formData.email.trim())) newErrors.email = 'Введите корректный email';
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Пароль должен содержать минимум 6 символов';
    }
    if (!formData.age || Number(formData.age) < 18) {
      newErrors.age = 'Возраст должен быть не меньше 18';
    }
    if (!formData.country) newErrors.country = 'Выберите страну';
    if (!formData.gender) newErrors.gender = 'Выберите пол';
    if (formData.skills.length === 0) newErrors.skills = 'Выберите хотя бы один жанр';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
    } else {
      setErrors({});
      setIsSubmitted(true);
      const { password: _password, ...publicData } = formData;
      setSubmittedData(publicData);
      login({ name: publicData.name.trim(), email: publicData.email.trim(), country: publicData.country });
      setFormData(prev => ({ ...prev, password: '' }));
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      age: '',
      country: '',
      gender: '',
      skills: [],
      about: '',
    });
    setErrors({});
    setIsSubmitted(false);
    setSubmittedData(null);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px', color: textColor }}>
      <h2 style={{ marginBottom: '20px', color: textColor }}>Регистрация пользователя</h2>

      {isSubmitted && (
        <div style={{ padding: '15px', backgroundColor: '#2e7d32', color: '#fff', borderRadius: '6px', marginBottom: '20px' }}>
          Форма успешно отправлена. <Link to="/profile">Открыть профиль</Link>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Имя */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: labelColor }}>Имя *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px', background: inputBg, color: textColor, border: `1px solid ${inputBorder}`, borderRadius: '4px' }}
          />
          {errors.name && <span style={{ color: '#ff4d4d', fontSize: '14px', display: 'block', marginTop: '4px' }}>{errors.name}</span>}
        </div>

        {/* Email */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: labelColor }}>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px', background: inputBg, color: textColor, border: `1px solid ${inputBorder}`, borderRadius: '4px' }}
          />
          {errors.email && <span style={{ color: '#ff4d4d', fontSize: '14px', display: 'block', marginTop: '4px' }}>{errors.email}</span>}
        </div>

        {/* Пароль */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: labelColor }}>Пароль *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px', background: inputBg, color: textColor, border: `1px solid ${inputBorder}`, borderRadius: '4px' }}
          />
          {errors.password && <span style={{ color: '#ff4d4d', fontSize: '14px', display: 'block', marginTop: '4px' }}>{errors.password}</span>}
        </div>

        {/* Возраст */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: labelColor }}>Возраст *</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px', background: inputBg, color: textColor, border: `1px solid ${inputBorder}`, borderRadius: '4px' }}
          />
          {errors.age && <span style={{ color: '#ff4d4d', fontSize: '14px', display: 'block', marginTop: '4px' }}>{errors.age}</span>}
        </div>

        {/* Страна */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: labelColor }}>Страна *</label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px', background: inputBg, color: textColor, border: `1px solid ${inputBorder}`, borderRadius: '4px' }}
          >
            <option value="">-- Выберите страну --</option>
            <option value="Казахстан">Казахстан</option>
            <option value="Германия">Германия</option>
            <option value="США">США</option>
          </select>
          {errors.country && <span style={{ color: '#ff4d4d', fontSize: '14px', display: 'block', marginTop: '4px' }}>{errors.country}</span>}
        </div>

        {/* Пол */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: labelColor }}>Пол *</label>
          <div style={{ display: 'flex', gap: '20px', marginTop: '5px' }}>
            <label style={{ color: labelColor }}>
              <input type="radio" name="gender" value="Мужской" checked={formData.gender === 'Мужской'} onChange={handleChange} /> Мужской
            </label>
            <label style={{ color: labelColor }}>
              <input type="radio" name="gender" value="Женский" checked={formData.gender === 'Женский'} onChange={handleChange} /> Женский
            </label>
          </div>
          {errors.gender && <span style={{ color: '#ff4d4d', fontSize: '14px', display: 'block', marginTop: '4px' }}>{errors.gender}</span>}
        </div>

        {/* Жанры */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: labelColor }}>Предпочитаемые жанры *</label>
          <div style={{ display: 'flex', gap: '15px', marginTop: '5px', flexWrap: 'wrap' }}>
            {SKILLS_OPTIONS.map((skill) => (
              <label key={skill} style={{ color: labelColor }}>
                <input type="checkbox" name="skills" value={skill} checked={formData.skills.includes(skill)} onChange={handleChange} /> {skill}
              </label>
            ))}
          </div>
          {errors.skills && <span style={{ color: '#ff4d4d', fontSize: '14px', display: 'block', marginTop: '4px' }}>{errors.skills}</span>}
        </div>

        {/* О себе */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: labelColor }}>О себе</label>
          <textarea
            name="about"
            rows="4"
            value={formData.about}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px', background: inputBg, color: textColor, border: `1px solid ${inputBorder}`, borderRadius: '4px' }}
          />
        </div>

        {/* Кнопки */}
        <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
          <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', background: '#e50914', color: '#fff', border: 'none', borderRadius: '4px' }}>
            Отправить
          </button>
          <button type="button" onClick={handleReset} style={{ padding: '10px 20px', cursor: 'pointer', background: '#555', color: '#fff', border: 'none', borderRadius: '4px' }}>
            {isSubmitted ? 'Очистить форму' : 'Сбросить'}
          </button>
        </div>
      </form>

      {/* Результаты */}
      {isSubmitted && submittedData && (
        <div style={{ marginTop: '30px', padding: '20px', border: `1px solid ${inputBorder}`, borderRadius: '8px', background: inputBg, color: textColor }}>
          <h3>Данные пользователя:</h3>
          <p><strong>Имя:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Возраст:</strong> {submittedData.age}</p>
          <p><strong>Страна:</strong> {submittedData.country}</p>
          <p><strong>Пол:</strong> {submittedData.gender}</p>
          <p><strong>Жанры:</strong> {submittedData.skills.join(', ')}</p>
          {submittedData.about && <p><strong>О себе:</strong> {submittedData.about}</p>}
        </div>
      )}
    </div>
  );
}