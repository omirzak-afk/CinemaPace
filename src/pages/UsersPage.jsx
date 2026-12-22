import React, { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import UserList from '../components/lab9/UserList';

export default function UsersPage() {
  const { data: users, loading, error, refetch } = useFetch(
    'https://jsonplaceholder.typicode.com/users'
  );

  const [search, setSearch] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('All');

  // Задержка поиска на 500 мс
  const debouncedSearch = useDebounce(search, 500);

  // Получаем уникальный список компаний для select
  const companies = useMemo(() => {
    if (!users) return [];
    const unique = new Set(users.map((u) => u.company?.name).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [users]);

  // Фильтруем уже загруженных пользователей без новых запросов к API
  const filteredUsers = useMemo(() => {
    if (!users) return [];
    return users.filter((user) => {
      const matchesName = user.name
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase().trim());
      const matchesCompany =
        selectedCompany === 'All' || user.company?.name === selectedCompany;
      return matchesName && matchesCompany;
    });
  }, [users, debouncedSearch, selectedCompany]);

  const handleClearSearch = () => {
    setSearch('');
    setSelectedCompany('All');
  };

  return (
    <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px', color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <h1>Каталог пользователей</h1>
        <button 
          onClick={refetch}
          style={{ padding: '8px 16px', background: '#444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          🔄 Повторить запрос
        </button>
      </div>

      {/* Панель поиска и фильтрации */}
      <div style={{ display: 'flex', gap: '15px', marginTop: '20px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Поиск по имени..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: '220px', padding: '10px', borderRadius: '4px', border: '1px solid #444', background: '#222', color: '#fff' }}
        />

        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #444', background: '#222', color: '#fff' }}
        >
          {companies.map((comp) => (
            <option key={comp} value={comp}>
              {comp === 'All' ? 'Все компании' : comp}
            </option>
          ))}
        </select>

        {(search || selectedCompany !== 'All') && (
          <button 
            onClick={handleClearSearch}
            style={{ padding: '10px 16px', background: '#e50914', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Очистить поиск
          </button>
        )}
      </div>

      {/* Три состояния страницы: Загрузка / Ошибка / Успех */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '40px', fontSize: '1.2rem' }}>
          Загрузка...
        </div>
      )}

      {error && (
        <div style={{ textAlign: 'center', padding: '30px', marginTop: '20px', background: '#3b1212', borderRadius: '8px', color: '#ff6b6b' }}>
          <p>Произошла ошибка: {error}</p>
          <button 
            onClick={refetch}
            style={{ marginTop: '10px', padding: '8px 16px', background: '#e50914', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Повторить запрос
          </button>
        </div>
      )}

      {!loading && !error && (
        <UserList users={filteredUsers} onClearSearch={handleClearSearch} />
      )}
    </div>
  );
}