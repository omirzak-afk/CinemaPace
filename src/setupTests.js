import '@testing-library/jest-dom';

// В тестах нет настоящей прокрутки страницы
window.scrollTo = () => {};

// В Node 25 и новее встроенный localStorage мешает тестам,
// поэтому для тестов создаём простое хранилище в памяти.
const data = new Map();

Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
    clear: () => data.clear(),
  },
});
