# CinemaPace

Учебный интернет-магазин кинотеатра: афиша, товары, корзина, избранное, личный кабинет.

**Стек:** React 19, Vite, React Router v6, Context API, Tailwind CSS v4, Vitest и React Testing Library.

## Запуск

```bash
npm install
npm run dev
```

Откройте адрес, который выведет Vite (обычно http://localhost:5173).

```bash
npm run build   # сборка
npm test        # тесты
npm run lint    # проверка кода
```

## Маршруты

| Маршрут | Страница |
| --- | --- |
| `/` | Главная |
| `/products` | Магазин: поиск, фильтр, сортировка |
| `/products/:id` | Детали товара |
| `/catalog` | Афиша |
| `/movie/:id` | Страница фильма |
| `/favorites` | Избранное |
| `/cart` | Корзина |
| `/login`, `/register` | Вход и регистрация |
| `/profile`, `/profile/orders`, `/profile/settings` | Личный кабинет, только после входа |
| `/hooks-demo` | Примеры props, useState и useEffect |
| любой другой адрес | Страница 404 |

## Где какая тема в коде

| Тема | Файл | Что показать |
| --- | --- | --- |
| Компоненты и JSX | `src/components/product/ProductCard.jsx` | Функциональный компонент, который возвращает JSX |
| Props | `src/components/demo/PropsDemo.jsx` | Родитель передаёт `title`, `price` и функцию `onBuy` |
| useState | `src/components/demo/Counter.jsx`, `TextToggle.jsx` | Счётчик 0–9 и текст по нажатию |
| useEffect | `src/components/demo/EffectDemo.jsx` | Без массива, `[]` и `[count]` |
| useEffect в проекте | `src/pages/CatalogPage.jsx` | Заголовок вкладки, клавиша Escape, очистка через `return` |
| Context API | `src/context/` | Тема, авторизация, избранное, корзина, заказы |
| React Router | `src/App.jsx` | `Routes`, `Route`, параметр `:id`, вложенный `/profile` |
| Навигация | `src/components/Header/Header.jsx` | `Link` и `NavLink` |
| Защищённый маршрут | `src/components/routes/ProtectedRoute.jsx` | `Navigate` на `/login` без входа |
| Страница 404 | `src/pages/NotFoundPage.jsx` | Маршрут `path="*"` |
| React.memo | `src/components/product/ProductCard.jsx` | Карточка не рендерится заново, если props те же |
| useMemo, useCallback | `src/pages/ProductsPage.jsx` | Фильтрация товаров и стабильная функция |
| Кастомные хуки | `src/hooks/useFetch.js`, `useDebounce.js`, `useDiscountTimer.js` | Загрузка данных, задержка поиска, таймер скидки до полуночи |
| Повторное использование | `src/components/movie/` | `PosterCard` на главной, в избранном и на странице фильма; `MovieSpecs` в быстром просмотре и на странице фильма |
| API | `src/services/api.js` | Товары с dummyjson.com, запасной список без сети |
| Tailwind и БЭМ | `src/index.css`, `src/components/Header/Header.jsx`, `src/pages/CartPage.jsx` | Классы блоков в шапке, утилиты на странице корзины |
| Тесты | `src/__tests__/` | Описание ниже |

В режиме разработки `React.StrictMode` специально запускает эффекты при загрузке дважды, поэтому в консоли сообщение `[]` видно два раза. В готовой сборке оно будет одно.

## Стили: Tailwind и БЭМ

- **БЭМ** даёт имена блокам: `product-card` (блок), `product-card__title` (элемент), `product-card__favorite--active` (модификатор). Эти классы описаны в `src/index.css`.
- **Tailwind** задаёт отступы, сетки и размеры прямо в JSX: `flex flex-wrap gap-3`, `mb-5`, `text-secondary`.
- Цвета проекта подключены к Tailwind через `@theme`, поэтому `bg-card` и `text-accent` меняются вместе с темой.
- Tailwind подключён в `vite.config.js` плагином `@tailwindcss/vite`. Сброс стилей (preflight) не используется: базовые стили проекта лежат в слое `base`.

## Описание тестирования

Используются Vitest (запускает тесты) и React Testing Library (рисует компонент и нажимает кнопки, как пользователь). Сеть в тестах заменена заглушкой, поэтому они не зависят от интернета.

| Файл | Вид | Что проверяет | Почему выбран |
| --- | --- | --- | --- |
| `HooksDemo.test.jsx` | Компонентный | Счётчик растёт, останавливается на 9 и сбрасывается; текст появляется; дочерний компонент вызывает функцию родителя; эффекты срабатывают по своим зависимостям | Это основа React: props, useState, useEffect |
| `ProductCard.test.jsx` | Компонентный | Карточка показывает данные из props и вызывает `onAddToCart` и `onToggleFavorite` | Карточка используется на всех страницах магазина |
| `useFetch.test.jsx` | Тест хука | Загрузка, данные, ошибка и повторный запрос | От хука зависят все страницы с данными |
| `Movies.test.jsx` | Интеграционный | В афише 10 фильмов на странице, есть сообщение, если ничего не найдено, на странице фильма показаны режиссёр и год, таймер скидки не сбрасывается после перехода | Афиша и страница фильма: главная часть проекта |
| `App.integration.test.jsx` | Интеграционный | Каталог без сети, фильтр данных API, поиск, корзина и её счётчик, защита профиля, вход, детали товара, страница 404 | Проверяет вместе маршруты, контекст и компоненты |

## Важно знать

- Вход и регистрация учебные: сервера нет, пароль не сохраняется.
- Корзина, избранное, заказы и профиль хранятся в `localStorage` браузера.
- Для постеров фильмов, шрифта и части фотографий нужен интернет.
- Факты о фильмах (год, длительность, режиссёр, страна, актёры) сверены с Википедией. Фото главного экрана, сока и комбо: Pexels, мороженого: Unsplash (Ian Dooley).
