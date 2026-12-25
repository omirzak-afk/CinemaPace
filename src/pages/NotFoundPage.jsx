import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="py-16 text-center">
      <h1 className="page__title">404</h1>
      <p className="mb-6 text-secondary">Страница не найдена</p>
      <Link className="button button--primary" to="/">← На главную</Link>
    </section>
  );
}
