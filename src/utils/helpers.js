export function formatPrice(price) {
  return `${Number(price || 0).toLocaleString('ru-RU')} ₸`;
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}