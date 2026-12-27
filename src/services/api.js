const BASE_URL = 'https://dummyjson.com';

export const FALLBACK_PRODUCTS = [
  {
    id: 'cinema-1',
    name: 'Билет IMAX 3D VIP',
    title: 'Билет IMAX 3D VIP',
    description: 'Премиальное кресло-реклайнер в центральном ряду зала IMAX с персональным столиком и обслуживанием.',
    price: 4500,
    category: 'Билеты',
    rating: 4.9,
    thumbnail: `${import.meta.env?.BASE_URL || '/'}products/ticket.webp`,
    brand: 'CinemaPace IMAX',
  },
  {
    id: 'cinema-2',
    name: 'Комбо «Киноман» (Попкорн XL + 2 Колы)',
    title: 'Комбо «Киноман» (Попкорн XL + 2 Колы)',
    description: 'Большое ведро карамельного или сырного попкорна на выбор и два прохладительных напитка по 0.5 л.',
    price: 3200,
    category: 'Снеки и бары',
    rating: 4.8,
    thumbnail: `${import.meta.env?.BASE_URL || '/'}products/combo.webp`,
    brand: 'CinemaBar',
  },
  {
    id: 'cinema-3',
    name: 'Подписка CinemaPace+ на 3 месяца',
    title: 'Подписка CinemaPace+ на 3 месяца',
    description: 'Скидка 20% на все билеты, бесплатное бронирование без комиссии и ранний доступ к премьерам.',
    price: 5990,
    category: 'Подписки',
    rating: 5.0,
    thumbnail: `${import.meta.env?.BASE_URL || '/'}products/pass.webp`,
    brand: 'CinemaPace',
  },
  {
    id: 'cinema-4',
    name: 'Худи CinemaPace Limited Edition',
    title: 'Худи CinemaPace Limited Edition',
    description: 'Плотный оверсайз-худи из 100% хлопка с фирменной вышивкой на груди и принтом киноленты.',
    price: 14900,
    category: 'Мерч',
    rating: 4.7,
    thumbnail: `${import.meta.env?.BASE_URL || '/'}products/hoodie.webp`,
    brand: 'CinemaPace Merch',
  },
  {
    id: 'cinema-5',
    name: 'Начос с сырным соусом и халапеньо',
    title: 'Начос с сырным соусом и халапеньо',
    description: 'Хрустящие кукурузные чипсы с тёплым соусом чеддер и острым перчиком халапеньо.',
    price: 2100,
    category: 'Снеки и бары',
    rating: 4.6,
    thumbnail: `${import.meta.env?.BASE_URL || '/'}products/nachos.webp`,
    brand: 'CinemaBar',
  },
  {
    id: 'cinema-6',
    name: 'Подарочный сертификат на 2 персоны',
    title: 'Подарочный сертификат на 2 персоны',
    description: 'Электронный сертификат на два билета в любой зал (включая Dolby Atmos) с открытой датой.',
    price: 7000,
    category: 'Сертификаты',
    rating: 4.9,
    thumbnail: `${import.meta.env?.BASE_URL || '/'}products/gift.webp`,
    brand: 'CinemaPace',
  },
];

// Только явно разрешённые позиции кинобара из внешнего API.
const ALLOWED_API_PRODUCTS = {
  'potato chips': { title: 'Картофельные чипсы', category: 'Снеки и бары', price: 900 },
  'juice': { title: 'Фруктовый сок', category: 'Напитки', price: 800, photo: 'juice' },
  'ice cream': { title: 'Мороженое', category: 'Снеки и бары', price: 1200, photo: 'ice-cream' },
  'soft drink': { title: 'Газированный напиток', category: 'Напитки', price: 850 },
};
const extra = [
  ['7', 'Билет 2D', 'Билеты', 2200, 'Стандартный билет на один киносеанс.', 'ticket'],
  ['8', 'Билет 3D', 'Билеты', 3000, 'Билет на сеанс в формате 3D.', 'ticket'],
  ['9', 'Карамельный попкорн XL', 'Снеки и бары', 1800, 'Большая порция сладкого попкорна.', 'popcorn'],
  ['10', 'Coca-Cola 0,5 л', 'Напитки', 900, 'Охлаждённый напиток к киносеансу.', 'drink'],
  ['11', 'Комбо для двоих', 'Комбо', 3900, 'Два напитка и две порции попкорна.', 'combo-two'],
  ['12', 'Семейное комбо', 'Комбо', 5900, 'Четыре напитка и большой попкорн для всей семьи.', 'combo-family'],
  ['13', 'Футболка CinemaPace', 'Мерч', 6900, 'Фирменная футболка для любителей кино.', 'shirt'],
  ['14', 'CinemaPass на месяц', 'Подписки', 3990, 'Месячная подписка на скидки и специальные предложения.', 'pass'],
  ['15', 'Подарочная карта 10 000 ₸', 'Сертификаты', 10000, 'Подарочная карта на билеты и кинобар.', 'gift'],
];
export const LOCAL_PRODUCTS = [...FALLBACK_PRODUCTS, ...extra.map(([id,title,category,price,description,art]) => ({
  id: `cinema-${id}`, name: title, title, category, price, description, rating: 4.8,
  thumbnail: `${import.meta.env?.BASE_URL || '/'}products/${art}.webp`, brand: 'CinemaPace',
}))];
function normalize(item) {
  if (!item || !Number.isInteger(item.id) || item.category !== 'groceries' || typeof item.title !== 'string') return null;
  const approved = ALLOWED_API_PRODUCTS[item.title.trim().toLowerCase()];
  if (!approved) return null;
  return { title: approved.title, category: approved.category, price: approved.price, id: `api-${item.id}`, name: approved.title,
    description: 'Тематический товар кинобара CinemaPace.', rating: Number.isFinite(item.rating) ? item.rating : 0,
    // для некоторых товаров берём своё фото вместо фото из API
    thumbnail: approved.photo ? `${import.meta.env?.BASE_URL || '/'}products/${approved.photo}.webp` : item.thumbnail,
    brand: 'CinemaBar' };
}
async function request(path, signal) {
  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (signal?.aborted) throw new DOMException('Запрос отменён', 'AbortError');
  signal?.addEventListener('abort', cancel, { once: true });
  const timer = setTimeout(cancel, 6500);
  try {
    const res = await fetch(`${BASE_URL}${path}`, { signal: controller.signal });
    if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) {
      throw new Error('API недоступен или вернул не JSON');
    }
    return await res.json();
  } catch (error) {
    if (controller.signal.aborted && !signal?.aborted) throw new Error('Истекло время ожидания API');
    throw error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}
export async function fetchProducts(signal) {
  try {
    const data = await request('/products/category/groceries?limit=100', signal);
    if (!Array.isArray(data.products)) throw new Error('Некорректный каталог');
    return [...LOCAL_PRODUCTS, ...data.products.map(normalize).filter(Boolean)];
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    return LOCAL_PRODUCTS;
  }
}
export async function fetchProductById(id, signal) {
  const local = LOCAL_PRODUCTS.find(p => String(p.id) === String(id) || String(p.id) === `cinema-${id}`);
  if (local) return local;
  if (!/^api-[1-9]\d*$/.test(String(id))) throw new Error(`Товар #${id} не найден`);
  try {
    const product = normalize(await request(`/products/${String(id).slice(4)}`, signal));
    if (!product) throw new Error("Товар не входит в ассортимент кинотеатра");
    return product;
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error(`Товар #${id} недоступен`);
  }
}
