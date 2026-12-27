export function formatPrice(price) {
  return `${Number(price || 0).toLocaleString('ru-RU')} ₸`;
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

// Секунды от времени now до полуночи
export function getSecondsToMidnight(now = new Date()) {
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.floor((midnight - now) / 1000);
}

// 3725 -> "01:02:05"
export function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [hours, minutes, seconds % 60].map((n) => String(n).padStart(2, '0')).join(':');
}
