import { render, screen, within, waitFor, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, afterEach, describe, it, expect, vi } from 'vitest';
import App from '../App';
import { FALLBACK_PRODUCTS, LOCAL_PRODUCTS } from '../services/api';
const renderAt = path => render(<App Router={MemoryRouter} routerProps={{ initialEntries: [path] }} />);
describe('Lab 14 · CinemaPace integration', () => {
  beforeEach(() => { localStorage.clear(); vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline'))); });
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
  it('renders the fallback catalogue', async () => {
    renderAt('/products');
    expect(await screen.findByRole('heading', { name: FALLBACK_PRODUCTS[0].title })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'В корзину' })).toHaveLength(LOCAL_PRODUCTS.length);
  });
  it('excludes unrelated API products when the network works', async () => {
    fetch.mockResolvedValue({ ok: true, headers: { get: () => 'application/json' }, json: async () => ({ products: [
      { id: 1, title: 'Mascara', category: 'beauty', price: 10 },
      { id: 2, title: 'Juice', category: 'groceries', price: 3, rating: 4 },
    ] }) });
    renderAt('/products');
    expect(await screen.findByRole('heading', { name: 'Фруктовый сок' })).toBeInTheDocument();
    expect(screen.queryByText('Mascara')).not.toBeInTheDocument();
  });
  it('filters by debounced search', async () => {
    const user = userEvent.setup(); renderAt('/products');
    await screen.findByRole('heading', { name: FALLBACK_PRODUCTS[0].title });
    await user.type(screen.getByPlaceholderText('Поиск товаров...'), 'IMAX');
    await waitFor(() => expect(screen.queryByRole('heading', { name: FALLBACK_PRODUCTS[1].title })).not.toBeInTheDocument());
    expect(screen.getByRole('heading', { name: FALLBACK_PRODUCTS[0].title })).toBeInTheDocument();
  });
  it('adds a product, updates the counter and changes quantity in cart', async () => {
    const user = userEvent.setup(); renderAt('/products');
    const heading = await screen.findByRole('heading', { name: FALLBACK_PRODUCTS[0].title });
    await user.click(within(heading.closest('article')).getByRole('button', { name: 'В корзину' }));
    await user.click(screen.getByRole('link', { name: 'Корзина (1)' }));
    expect(screen.getByRole('heading', { name: FALLBACK_PRODUCTS[0].title })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '+' }));
    expect(screen.getByRole('link', { name: 'Корзина (2)' })).toBeInTheDocument();
  });
  it('redirects unauthenticated profile visitors to login', async () => {
    renderAt('/profile/orders');
    expect(await screen.findByRole('heading', { name: 'Вход в аккаунт' })).toBeInTheDocument();
  });
  it('renders 404 for an unknown route', () => {
    renderAt('/nonexistent'); expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
  });
  it('opens product details', async () => {
    renderAt('/products/cinema-1');
    expect(await screen.findByRole('heading', { name: FALLBACK_PRODUCTS[0].title })).toBeInTheDocument();
  });
  it('returns to the protected page after valid demo login', async () => {
    const user = userEvent.setup(); renderAt('/profile/orders');
    await user.type(screen.getByLabelText('Email'), 'demo@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'demo123');
    await user.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText('У вас пока нет оформленных заказов.')).toBeInTheDocument();
  });
});
