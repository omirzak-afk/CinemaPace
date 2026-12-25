import { useState, useEffect } from 'react';
import Card from '../components/Card/Card';
import CategoryFilter from '../components/Filters/CategoryFilter';
import Button from '../components/common/Button';
import { Loader } from '../components/common/StatusBlocks';
import Modal from '../components/UI/Modal';
import { useFavorites } from '../context/FavoritesContext';
import { usePurchases } from '../context/PurchaseContext';
import { useDebounce } from '../hooks/useDebounce';
import { initialMovies } from '../data/movies';

const DIRECTORS = ['Кристофер Нолан', 'Квентин Тарантино', 'Дэвид Финчер', 'Стивен Спилберг', 'Джеймс Кэмерон'];

export default function CatalogPage() {
  const { favorites, toggleFavorite } = useFavorites();
  const { addPurchase } = usePurchases();

  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 500);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('price-asc');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [discountTime, setDiscountTime] = useState(600);
  const [toastMessage, setToastMessage] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Первичная загрузка
  useEffect(() => {
    const timer = setTimeout(() => {
      setMovies(initialMovies);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // document.title
  useEffect(() => {
    document.title =
      selectedCategory && selectedCategory !== 'All'
        ? `${selectedCategory} | CinemaPace`
        : 'Каталог | CinemaPace';
  }, [selectedCategory]);

  // Таймер акции
  useEffect(() => {
    if (discountTime <= 0) return;
    const interval = setInterval(() => setDiscountTime((p) => p - 1), 1000);
    return () => clearInterval(interval);
  }, [discountTime]);

  // Scroll to top при смене страницы
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Escape для закрытия модалки
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModalOpen]);

  // Авто-скрытие Toast
  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Прогресс-бар скролла
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg) => setToastMessage(msg);

  const itemsPerPage = 3;

  const filtered = movies
    .filter((m) => {
      const byCat = selectedCategory === 'All' || m.category === selectedCategory;
      const bySearch = m.title.toLowerCase().includes(debouncedSearch.toLowerCase());
      return byCat && bySearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      return 0;
    });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const currentMovies = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatTime = (s) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  const handleBuy = () => {
    addPurchase(selectedMovie, quantity);
    showToast(`Куплено ${quantity} билет(ов) на "${selectedMovie.title}"!`);
    setIsModalOpen(false);
  };

  const specs = selectedMovie
    ? [
        { label: 'Режиссёр', value: DIRECTORS[selectedMovie.id % 5] },
        { label: 'Жанр', value: selectedMovie.category },
        { label: 'Год', value: 2010 + (selectedMovie.id % 15) },
        { label: 'Длительность', value: `${90 + ((selectedMovie.id * 7) % 90)} мин` },
      ]
    : [];

  return (
    <>
      {/* Прогресс-бар: ширина меняется при прокрутке, поэтому она в style */}
      <div className="fixed top-0 left-0 z-1000 h-1 bg-accent" style={{ width: `${scrollProgress}%` }} />

      {toastMessage && (
        <div role="status" className="fixed right-5 bottom-5 z-1000 rounded-lg bg-accent px-5 py-3 font-bold text-white shadow-lg">
          {toastMessage}
        </div>
      )}

      <h1 className="page__title">Афиша</h1>
      <p className="mb-6 rounded-lg border border-line bg-card p-3 text-center text-sm">
        🔥 Скидка 20%! До конца: <strong>{formatTime(discountTime)}</strong>
      </p>

      <div className="search-panel">
        <input
          className="search-panel__input"
          placeholder="Поиск фильма..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
        />
        <select
          className="search-panel__select"
          aria-label="Сортировка"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="rating-desc">По рейтингу</option>
        </select>
      </div>

      <CategoryFilter
        categories={['All', 'Фантастика', 'Боевик', 'Драма', 'Комедия']}
        selectedCategory={selectedCategory}
        onSelectCategory={(c) => {
          setSelectedCategory(c);
          setCurrentPage(1);
        }}
      />

      {isLoading ? (
        <Loader text="🎬 Загрузка каталога фильмов..." />
      ) : (
        <div className="movie-grid">
          {currentMovies.map((movie) => (
            <Card
              key={movie.id}
              title={movie.title}
              imageUrl={movie.img}
              price={movie.price}
              rating={movie.rating}
              category={movie.category}
              isFavorite={favorites.includes(movie.id)}
              onToggleFavorite={() => {
                toggleFavorite(movie.id);
                showToast(
                  favorites.includes(movie.id)
                    ? 'Удалено из избранного'
                    : 'Добавлено в избранное!'
                );
              }}
              onQuickView={() => {
                setSelectedMovie(movie);
                setQuantity(1);
                setIsModalOpen(true);
              }}
            />
          ))}
        </div>
      )}

      <div className="my-9 flex flex-wrap items-center justify-center gap-4 text-sm text-secondary">
        <Button variant="secondary" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
          ← Назад
        </Button>
        <span>Страница {currentPage} из {totalPages}</span>
        <Button variant="secondary" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>
          Вперёд →
        </Button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {selectedMovie && (
          <div className="movie-details">
            <div className="movie-details__header">
              <img src={selectedMovie.img} alt={selectedMovie.title} className="movie-details__poster" />
              <div className="movie-details__info">
                <span className="badge self-start">{selectedMovie.category}</span>
                <h2 className="movie-details__title">{selectedMovie.title}</h2>
                <div className="movie-details__meta">
                  ⭐ <strong className="movie-details__rating">{selectedMovie.rating}</strong>
                  <span>•</span>
                  <span>{2010 + (selectedMovie.id % 15)}</span>
                  <span>•</span>
                  <span>{90 + ((selectedMovie.id * 7) % 90)} мин</span>
                </div>
                <p className="movie-details__text">{selectedMovie.desc}</p>
              </div>
            </div>

            <div className="movie-details__specs">
              {specs.map((spec) => (
                <div className="movie-details__spec" key={spec.label}>
                  <span className="movie-details__label">{spec.label}</span>
                  <span className="movie-details__value">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="movie-details__order">
              <div>
                <div className="movie-details__old-price">{Math.round(selectedMovie.price * 1.25)} ₸</div>
                <div className="movie-details__price">
                  {selectedMovie.price} ₸
                  <span className="movie-details__discount">−20%</span>
                </div>
              </div>

              <div className="quantity">
                <button className="quantity__button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
                <strong>{quantity}</strong>
                <button className="quantity__button" onClick={() => setQuantity((q) => q + 1)}>+</button>
              </div>
            </div>

            <div className="movie-details__total">
              <span>Итого:</span>
              <strong className="movie-details__sum">{selectedMovie.price * quantity} ₸</strong>
            </div>

            <Button className="w-full" onClick={handleBuy}>🎟 Купить билеты</Button>
          </div>
        )}
      </Modal>
    </>
  );
}
