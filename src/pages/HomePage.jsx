import { Link } from 'react-router-dom';
import { FALLBACK_PRODUCTS, LOCAL_PRODUCTS } from '../services/api';
import { formatPrice } from '../utils/helpers';
import PosterCard from '../components/movie/PosterCard';
import TestimonialCard from '../components/Testimonials/TestimonialCard';
import { initialMovies } from '../data/movies';
import { initialTestimonials } from '../data/testimonials';

// Пять фильмов с самым высоким рейтингом
const topMovies = [...initialMovies].sort((a, b) => b.rating - a.rating).slice(0, 5);

const combo = LOCAL_PRODUCTS.find((product) => product.id === 'cinema-11');

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <div className="hero__content">
          <p className="page__eyebrow">АЛМАТЫ · КИНОТЕАТР</p>
          <h1 className="hero__title">Кино начинается<br /> <em className="hero__title-accent">с эмоций.</em></h1>
          <p className="hero__text">
            Большой экран, любимые фильмы и всё для идеального вечера. Выбирай билеты, снеки и эксклюзивный мерч.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="button button--primary" to="/catalog">Смотреть афишу →</Link>
            <Link className="button button--secondary" to="/products">Открыть магазин</Link>
          </div>
        </div>

        <div className="ticket" aria-hidden="true">
          <span className="ticket__text">CINEMAPACE / VIP</span>
          <strong className="ticket__title">IMAX</strong>
          <span className="ticket__text">YOUR NEXT GREAT ESCAPE</span>
          <div className="ticket__barcode" />
          <small className="ticket__text">ADMIT ONE · PREMIUM EXPERIENCE</small>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2 className="section__title">Лучшее в афише</h2>
          <Link className="section__link" to="/catalog">Все фильмы →</Link>
        </div>
        <div className="poster-grid">
          {topMovies.map((movie) => <PosterCard key={movie.id} movie={movie} />)}
        </div>
      </section>

      <section className="promo">
        <img className="promo__image" src={combo.thumbnail} alt="Два ведра попкорна и напитки на столе" loading="lazy" />
        <div className="promo__content">
          <p className="page__eyebrow">КИНОБАР</p>
          <h2 className="promo__title">{combo.title}</h2>
          <p className="promo__text">{combo.description} Всего {formatPrice(combo.price)}.</p>
          <Link className="button button--primary" to={`/products/${combo.id}`}>Выбрать комбо</Link>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2 className="section__title">Популярное в магазине</h2>
          <Link className="section__link" to="/products">Все товары →</Link>
        </div>
        <div className="product-grid">
          {FALLBACK_PRODUCTS.slice(0, 4).map((product) => (
            <Link className="feature-card" key={product.id} to={`/products/${product.id}`}>
              <img className="feature-card__photo" src={product.thumbnail} alt="" loading="lazy" />
              <div className="feature-card__body">
                <small className="feature-card__category">{product.category}</small>
                <h3 className="feature-card__title">{product.title}</h3>
                <strong className="mt-auto">{formatPrice(product.price)} →</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <h2 className="testimonials__title">Отзывы зрителей</h2>
        <div className="testimonials__grid">
          {initialTestimonials.slice(0, 3).map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </section>
    </div>
  );
}
