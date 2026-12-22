const baseProducts = [
  { id: 1, name: 'Комбо «Киноман» (Попкорн L + 2 Колы)', category: 'Комбо-наборы', price: 4500, rating: 4.9 },
  { id: 2, name: 'Карамельный попкорн XL', category: 'Попкорн', price: 2800, rating: 4.8 },
  { id: 3, name: 'Сырный попкорн L', category: 'Попкорн', price: 2400, rating: 4.7 },
  { id: 4, name: 'Начос с сырным соусом', category: 'Закуски', price: 2600, rating: 4.8 },
  { id: 5, name: 'VIP-билет IMAX (Открытая дата)', category: 'Билеты и сертификаты', price: 6500, rating: 5.0 },
  { id: 6, name: 'Подарочный сертификат на 2 персоны', category: 'Билеты и сертификаты', price: 9000, rating: 4.9 },
  { id: 7, name: 'Фирменные 3D-очки RealD', category: 'Аксессуары', price: 1200, rating: 4.5 },
  { id: 8, name: 'Кока-Кола 0.8 л (разливная)', category: 'Напитки', price: 1100, rating: 4.6 },
  { id: 9, name: 'Комбо «Для двоих» (2 попкорна + 2 напитка)', category: 'Комбо-наборы', price: 6800, rating: 4.9 },
  { id: 10, name: 'Коллекционный стакан с фигуркой героя', category: 'Мерч', price: 5500, rating: 4.8 },
  { id: 11, name: 'Айс-Ти персиковый 0.5 л', category: 'Напитки', price: 950, rating: 4.4 },
  { id: 12, name: 'Хот-дог классический', category: 'Закуски', price: 1900, rating: 4.6 },
  { id: 13, name: 'Солёный попкорн M', category: 'Попкорн', price: 1800, rating: 4.5 },
  { id: 14, name: 'Комбо «Детское» + игрушка', category: 'Комбо-наборы', price: 3600, rating: 4.8 },
  { id: 15, name: 'Худи CinemaPace Limited Edition', category: 'Мерч', price: 18500, rating: 4.9 },
  { id: 16, name: 'Минеральная вода без газа 0.5 л', category: 'Напитки', price: 600, rating: 4.3 },
  { id: 17, name: 'Картофель фри с кетчупом', category: 'Закуски', price: 1500, rating: 4.6 },
  { id: 18, name: 'Абонемент на 5 любых сеансов', category: 'Билеты и сертификаты', price: 14000, rating: 4.9 },
  { id: 19, name: 'Постер коллекционный IMAX A2', category: 'Мерч', price: 2200, rating: 4.7 },
  { id: 20, name: 'Плед флисовый для ночных сеансов', category: 'Аксессуары', price: 4200, rating: 4.8 }
];

// Функция для генерации 20 или 1000 позиций (для дополнительного задания)
export function getProducts(count = 20) {
  if (count <= baseProducts.length) {
    return baseProducts.slice(0, count);
  }
  const result = [...baseProducts];
  const categories = ['Комбо-наборы', 'Попкорн', 'Напитки', 'Закуски', 'Мерч'];
  for (let i = baseProducts.length + 1; i <= count; i++) {
    result.push({
      id: i,
      name: `Кино-набор #${i} (${categories[i % categories.length]})`,
      category: categories[i % categories.length],
      price: 800 + ((i * 350) % 15000),
      rating: Number((3.8 + ((i * 7) % 13) / 10).toFixed(1))
    });
  }
  return result;
}