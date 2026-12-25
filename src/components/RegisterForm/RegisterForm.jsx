import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { validateEmail } from '../../utils/helpers';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import Card from '../common/Card';

const SKILLS_OPTIONS = ['Фантастика', 'Боевики', 'Драмы', 'Комедии'];
const COUNTRY_OPTIONS = [
  { value: '', label: 'Выберите страну' },
  { value: 'Казахстан', label: 'Казахстан' },
  { value: 'Германия', label: 'Германия' },
  { value: 'США', label: 'США' },
];

export default function RegisterForm() {
  const { login } = useAuth();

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
    <div className="mx-auto my-8 max-w-150">
      <h1 className="page__title">Регистрация</h1>

      {isSubmitted && (
        <p role="status" className="mb-5 rounded-lg bg-green-800 p-4 text-white">
          Форма успешно отправлена. <Link className="font-bold underline" to="/profile">Открыть профиль</Link>
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <Input label="Имя *" name="name" value={formData.name} onChange={handleChange} error={errors.name} />
        <Input label="Email *" type="email" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
        <Input label="Пароль *" type="password" name="password" value={formData.password} onChange={handleChange} error={errors.password} />
        <Input label="Возраст *" type="number" name="age" value={formData.age} onChange={handleChange} error={errors.age} />
        <Select label="Страна *" name="country" value={formData.country} onChange={handleChange} options={COUNTRY_OPTIONS} error={errors.country} />

        <fieldset className="field border-0">
          <legend className="field__label">Пол *</legend>
          <div className="flex gap-5">
            {['Мужской', 'Женский'].map((gender) => (
              <label key={gender}>
                <input type="radio" name="gender" value={gender} checked={formData.gender === gender} onChange={handleChange} /> {gender}
              </label>
            ))}
          </div>
          {errors.gender && <span className="field__error">{errors.gender}</span>}
        </fieldset>

        <fieldset className="field border-0">
          <legend className="field__label">Предпочитаемые жанры *</legend>
          <div className="flex flex-wrap gap-4">
            {SKILLS_OPTIONS.map((skill) => (
              <label key={skill}>
                <input type="checkbox" name="skills" value={skill} checked={formData.skills.includes(skill)} onChange={handleChange} /> {skill}
              </label>
            ))}
          </div>
          {errors.skills && <span className="field__error">{errors.skills}</span>}
        </fieldset>

        <div className="field">
          <label className="field__label" htmlFor="about">О себе</label>
          <textarea id="about" className="field__input" name="about" rows="4" value={formData.about} onChange={handleChange} />
        </div>

        <div className="mt-5 flex gap-4">
          <Button type="submit">Отправить</Button>
          <Button variant="secondary" onClick={handleReset}>{isSubmitted ? 'Очистить форму' : 'Сбросить'}</Button>
        </div>
      </form>

      {isSubmitted && submittedData && (
        <Card className="mt-8 grid gap-2">
          <h2 className="text-xl">Данные пользователя</h2>
          <p><strong>Имя:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Возраст:</strong> {submittedData.age}</p>
          <p><strong>Страна:</strong> {submittedData.country}</p>
          <p><strong>Пол:</strong> {submittedData.gender}</p>
          <p><strong>Жанры:</strong> {submittedData.skills.join(', ')}</p>
          {submittedData.about && <p><strong>О себе:</strong> {submittedData.about}</p>}
        </Card>
      )}
    </div>
  );
}
