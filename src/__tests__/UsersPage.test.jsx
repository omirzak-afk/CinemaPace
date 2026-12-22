import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, test, expect, vi, beforeEach } from 'vitest';
import UsersPage from '../pages/UsersPage';

const mockUsers = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'leanne@test.com', phone: '111', company: { name: 'Romaguera' } },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'ervin@test.com', phone: '222', company: { name: 'Deckow' } },
];

describe('UsersPage Async Tests', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  test('14. Показывает состояние Loading при загрузке', () => {
    global.fetch = vi.fn(() => new Promise(() => {}));
    render(
      <MemoryRouter>
        <UsersPage />
      </MemoryRouter>
    );
    expect(screen.getByText(/загрузка/i)).toBeInTheDocument();
  });

  test('15. Отображает пользователей после успешного запроса', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockUsers),
      })
    );

    render(
      <MemoryRouter>
        <UsersPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
  });

  test('16. Показывает ошибку и перезагружает данные по кнопке «Повторить запрос»', async () => {
    const user = userEvent.setup();
    global.fetch = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 500, statusText: 'Server Error' })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockUsers) });

    render(
      <MemoryRouter>
        <UsersPage />
      </MemoryRouter>
    );

    expect(await screen.findByText(/произошла ошибка/i)).toBeInTheDocument();

    const retryButtons = screen.getAllByRole('button', { name: /повторить запрос/i });
    await user.click(retryButtons[retryButtons.length - 1]);

    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
  });

  test('17. Фильтрует пользователей при вводе в поиск', async () => {
    const user = userEvent.setup();
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockUsers),
      })
    );

    render(
      <MemoryRouter>
        <UsersPage />
      </MemoryRouter>
    );

    await screen.findByText('Leanne Graham');
    await user.type(screen.getByPlaceholderText(/поиск по имени/i), 'Ervin');

    await waitFor(
      () => {
        expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
        expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
      },
      { timeout: 1000 }
    );
  });
});