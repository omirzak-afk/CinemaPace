import { Link } from 'react-router-dom';
import { FALLBACK_PRODUCTS } from '../services/api';
import { formatPrice } from '../utils/helpers';
import TestimonialCard from '../components/Testimonials/TestimonialCard';
import { initialTestimonials } from '../data/testimonials';

export default function HomePage() {
  return <div className="cp-home">
    <section className="cp-hero">
      <div><p className="cp-eyebrow">ALMATY · CINEMA EXPERIENCE</p>
      <h1>Кино начинается<br/> <em>с эмоций.</em></h1>
      <p>Большой экран, любимые фильмы и всё для идеального вечера. Выбирай билеты, снеки и эксклюзивный мерч.</p>
      <div className="cp-hero-actions"><Link className="cp-primary" to="/products">Открыть магазин →</Link><Link className="cp-secondary" to="/catalog">Смотреть афишу</Link></div></div>
      <div className="cp-ticket"><span>CINEMAPACE / VIP</span><strong>IMAX</strong><span>YOUR NEXT GREAT ESCAPE</span><div className="cp-barcode"/><small>ADMIT ONE · PREMIUM EXPERIENCE</small></div>
    </section>
    <section className="cp-feature"><p className="cp-eyebrow">ВЫБОР ЗРИТЕЛЕЙ</p><h2>Больше, чем просто кино</h2><div className="cp-products">{FALLBACK_PRODUCTS.slice(0,3).map(p => <Link className="cp-feature-card" key={p.id} to={`/products/${p.id}`}><img src={p.thumbnail} alt=""/><div><small>{p.category}</small><h3>{p.title}</h3><strong>{formatPrice(p.price)} →</strong></div></Link>)}</div></section>
    <section className="testimonials-section"><h2>Отзывы зрителей</h2><div className="testimonials-grid">{initialTestimonials.map(t => <TestimonialCard key={t.id} {...t}/>)}</div></section>
  </div>;
}
