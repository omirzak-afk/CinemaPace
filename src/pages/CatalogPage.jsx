import { useState, useEffect } from 'react';
import Card from '../components/Card/Card';
import CategoryFilter from '../components/Filters/CategoryFilter';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { useFavorites } from '../context/FavoritesContext';
import { usePurchases } from '../context/PurchaseContext';
import { initialMovies } from '../data/movies';

export default function CatalogPage() {
  const { favorites, toggleFavorite } = useFavorites();
  const { addPurchase } = usePurchases();

  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('price-asc');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [discountTime, setDiscountTime] = useState(600);
  const [toastMessage, setToastMessage] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // 1. Первичная загрузка
  useEffect(() => {
    const timer = setTimeout(() => {
      setMovies(initialMovies);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // 4. document.title
  useEffect(() => {
    document.title =
      selectedCategory && selectedCategory !== 'All'
        ? `${selectedCategory} | CinemaPace`
        : 'Каталог | CinemaPace';
  }, [selectedCategory]);

  // 5. Debounce-поиск
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 6. Таймер акции
  useEffect(() => {
    if (discountTime <= 0) return;
    const interval = setInterval(() => setDiscountTime((p) => p - 1), 1000);
    return () => clearInterval(interval);
  }, [discountTime]);

  // 9. Лог смены категории/страницы
  useEffect(() => {
    console.log(`Запрошен список для "${selectedCategory}", стр. ${currentPage}`);
  }, [selectedCategory, currentPage]);

  // 10. Scroll to top при смене страницы
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // 11. Escape для закрытия модалки
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModalOpen]);

  // 12. Авто-скрытие Toast
  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // 13. AbortController
  useEffect(() => {
    const controller = new AbortController();
    return () => controller.abort();
  }, [debouncedSearch]);

  // 14. Прогресс-бар скролла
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

  return (
    <>
      {/* Прогресс-бар */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '4px',
          backgroundColor: 'var(--accent)',
          width: `${scrollProgress}%`,
          zIndex: 9999,
          transition: 'width 0.1s',
        }}
      />

      {/* Toast */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            background: 'var(--accent)',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: 8,
            zIndex: 9999,
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            fontWeight: 700,
          }}
        >
          {toastMessage}
        </div>
      )}

      {/* Баннер скидки */}
      <div
        style={{
          background: 'var(--bg-card)',
          color: 'var(--text-primary)',
          textAlign: 'center',
          padding: '10px',
          fontSize: 14,
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        🔥 Скидка 20%! До конца: <strong>{formatTime(discountTime)}</strong>
      </div>

      {/* Контент */}
      <div className="main-content">
        <div className="controls-panel">
          <input
            className="search-input"
            placeholder="Поиск фильма..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
          <select
            className="sort-select"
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
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
            🎬 Загрузка каталога фильмов...
          </div>
        ) : (
          <div className="movies-grid">
            {currentMovies.map((movie) => (
              <Card
                key={movie.id}
                title={movie.title}
                description={movie.desc}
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

        <div className="pagination">
          <Button
            variant="theme"
            text="← Назад"
            isDisabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          />
          <span>
            Страница {currentPage} из {totalPages}
          </span>
          <Button
            variant="theme"
            text="Вперёд →"
            isDisabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          />
        </div>
      </div>

      {/* Модалка */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {selectedMovie && (
          <div className="movie-modal">
            <div className="movie-modal-header">
              <img
                src={selectedMovie.img}
                alt={selectedMovie.title}
                className="movie-modal-poster"
              />
              <div className="movie-modal-headline">
                <span className="category-badge">{selectedMovie.category}</span>
                <h2>{selectedMovie.title}</h2>

                <div className="movie-modal-rating">
                  ⭐ <strong>{selectedMovie.rating}</strong>
                  <span className="movie-modal-dot">•</span>
                  <span>{2010 + (selectedMovie.id % 15)}</span>
                  <span className="movie-modal-dot">•</span>
                  <span>{90 + ((selectedMovie.id * 7) % 90)} мин</span>
                </div>

                <p className="movie-modal-desc">{selectedMovie.desc}</p>
              </div>
            </div>

            <div className="movie-modal-specs">
              <div className="movie-spec">
                <span className="spec-label">Режиссёр</span>
                <span className="spec-value">
                  {[
                    'Кристофер Нолан',
                    'Квентин Тарантино',
                    'Дэвид Финчер',
                    'Стивен Спилберг',
                    'Джеймс Кэмерон',
                  ][selectedMovie.id % 5]}
                </span>
              </div>
              <div className="movie-spec">
                <span className="spec-label">Жанр</span>
                <span className="spec-value">{selectedMovie.category}</span>
              </div>
              <div className="movie-spec">
                <span className="spec-label">Год</span>
                <span className="spec-value">{2010 + (selectedMovie.id % 15)}</span>
              </div>
              <div className="movie-spec">
                <span className="spec-label">Длительность</span>
                <span className="spec-value">
                  {90 + ((selectedMovie.id * 7) % 90)} мин
                </span>
              </div>
            </div>

            <div className="movie-modal-price-block">
              <div className="movie-modal-price">
                <div>
                  <div className="price-old">
                    {Math.round(selectedMovie.price * 1.25)} ₸
                  </div>
                  <div className="price-current">
                    {selectedMovie.price} ₸
                    <span className="price-badge">−20%</span>
                  </div>
                </div>
              </div>

              <div className="quantity-control">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
                <strong>{quantity}</strong>
                <button onClick={() => setQuantity((q) => q + 1)}>+</button>
              </div>
            </div>

            <div className="movie-modal-total">
              <span>Итого:</span>
              <strong>{selectedMovie.price * quantity} ₸</strong>
            </div>

            <button className="confirm-btn" onClick={handleBuy}>
              🎟 Купить билеты
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}