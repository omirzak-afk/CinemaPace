import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import ProductCard from '../components/product/ProductCard';

const product = { id: 'cinema-1', title: 'Билет IMAX', category: 'Билеты', price: 4500, rating: 4.9, thumbnail: '/ticket.webp' };

function renderCard(props) {
  return render(
    <MemoryRouter>
      <ProductCard product={product} isFavorite={false} onAddToCart={vi.fn()} onToggleFavorite={vi.fn()} {...props} />
    </MemoryRouter>
  );
}

describe('ProductCard', () => {
  it('показывает данные из props', () => {
    renderCard();
    expect(screen.getByRole('heading', { name: 'Билет IMAX' })).toBeInTheDocument();
    expect(screen.getByText('Билеты')).toBeInTheDocument();
    expect(screen.getByText(/4\s?500/)).toBeInTheDocument();
  });

  it('вызывает функции из props по нажатию', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    const onToggleFavorite = vi.fn();
    renderCard({ onAddToCart, onToggleFavorite });
    await user.click(screen.getByRole('button', { name: 'В корзину' }));
    await user.click(screen.getByRole('button', { name: 'В избранное' }));
    expect(onAddToCart).toHaveBeenCalledWith(product);
    expect(onToggleFavorite).toHaveBeenCalledWith(product);
  });
});
