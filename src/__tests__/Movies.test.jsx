import { render, screen, within, waitFor, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, afterEach, describe, it, expect, vi } from 'vitest';
import App from '../App';
import { formatTime, getSecondsToMidnight } from '../utils/helpers';

const renderAt = (path) =>
  render(<App Router={MemoryRouter} routerProps={{ initialEntries: [path] }} />);

// "До конца: 01:02:05" -> 3725
const readTimer = () => {
  const [h, m, s] = screen.getByText(/^\d\d:\d\d:\d\d$/).textContent.split(':').map(Number);
  return h * 3600 + m * 60 + s;
};

describe('Афиша и страница фильма', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline')));
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('считает время до полуночи', () => {
    expect(getSecondsToMidnight(new Date(2026, 11, 28, 22, 57, 55))).toBe(3725);
    expect(formatTime(3725)).toBe('01:02:05');
  });

  it('показывает 10 фильмов на странице: два ряда по 5', async () => {
    renderAt('/catalog');
    expect(await screen.findAllByRole('button', { name: 'Быстрый просмотр' }, { timeout: 2000 })).toHaveLength(10);
  });

  it('пишет, что фильмы не найдены', async () => {
    const user = userEvent.setup();
    renderAt('/catalog');
    await user.type(screen.getByLabelText('Поиск фильма'), 'ыыы');
    expect(await screen.findByText(/Фильмы не найдены/, {}, { timeout: 2000 })).toBeInTheDocument();
  });

  it('таймер скидки не сбрасывается при переходе между страницами', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 28, 20, 0, 0) });
    const user = userEvent.setup();
    renderAt('/catalog');
    expect(readTimer()).toBe(4 * 3600);

    const menu = screen.getByRole('navigation', { name: 'Магазин' });
    await user.click(within(menu).getByRole('link', { name: 'Главная' }));
    vi.setSystemTime(new Date(2026, 11, 28, 20, 1, 0)); // прошла минута
    await user.click(within(menu).getByRole('link', { name: 'Афиша' }));

    await waitFor(() => expect(readTimer()).toBe(4 * 3600 - 60));
  });

  it('показывает информацию о фильме', () => {
    renderAt('/movie/1');
    expect(screen.getByRole('heading', { name: 'Интерстеллар' })).toBeInTheDocument();
    expect(screen.getByText('Кристофер Нолан')).toBeInTheDocument();
    expect(screen.getByText('169 мин')).toBeInTheDocument();
  });
});
