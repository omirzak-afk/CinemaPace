import { Link } from 'react-router-dom';
import { FALLBACK_PRODUCTS } from '../services/api';
import { formatPrice } from '../utils/helpers';
import TestimonialCard from '../components/Testimonials/TestimonialCard';
import { initialTestimonials } from '../data/testimonials';

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <div>
          <p className="page__eyebrow">ALMATY · CINEMA EXPERIENCE</p>
          <h1 className="hero__title">Кино начинается<br /> <em className="hero__title-accent">с эмоций.</em></h1>
          <p className="hero__text">
            Большой экран, любимые фильмы и всё для идеального вечера. Выбирай билеты, снеки и эксклюзивный мерч.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="button button--primary" to="/products">Открыть магазин →</Link>
            <Link className="button button--secondary" to="/catalog">Смотреть афишу</Link>
          </div>
        </div>

        <div className="ticket">
          <span className="ticket__text">CINEMAPACE / VIP</span>
          <strong className="ticket__title">IMAX</strong>
          <span className="ticket__text">YOUR NEXT GREAT ESCAPE</span>
          <div className="ticket__barcode" />
          <small className="ticket__text">ADMIT ONE · PREMIUM EXPERIENCE</small>
        </div>
      </section>

      <section className="section">
        <p className="page__eyebrow">ВЫБОР ЗРИТЕЛЕЙ</p>
        <h2 className="section__title">Больше, чем просто кино</h2>
        <div className="product-grid">
          {FALLBACK_PRODUCTS.slice(0, 3).map((product) => (
            <Link className="feature-card" key={product.id} to={`/products/${product.id}`}>
              <img className="feature-card__photo" src={product.thumbnail} alt="" />
              <div className="feature-card__body">
                <small className="feature-card__category">{product.category}</small>
                <h3>{product.title}</h3>
                <strong>{formatPrice(product.price)} →</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <h2 className="testimonials__title">Отзывы зрителей</h2>
        <div className="testimonials__grid">
          {initialTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </section>
    </div>
  );
}
