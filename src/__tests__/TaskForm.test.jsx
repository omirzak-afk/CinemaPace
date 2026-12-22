import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect, vi } from 'vitest';
import TaskForm from '../components/lab11/TaskForm';

describe('TaskForm', () => {
  test('1. Отображает поле ввода задачи', () => {
    render(<TaskForm onAddTask={vi.fn()} />);
    expect(screen.getByPlaceholderText(/введите новую задачу/i)).toBeInTheDocument();
  });

  test('2. Отображает кнопку «Добавить»', () => {
    render(<TaskForm onAddTask={vi.fn()} />);
    expect(screen.getByRole('button', { name: /добавить/i })).toBeInTheDocument();
  });

  test('3. Вызывает onAddTask при вводе текста и клике на «Добавить»', async () => {
    const user = userEvent.setup();
    const handleAdd = vi.fn();
    render(<TaskForm onAddTask={handleAdd} />);

    await user.type(screen.getByPlaceholderText(/введите новую задачу/i), 'Купить билеты в IMAX');
    await user.click(screen.getByRole('button', { name: /добавить/i }));

    expect(handleAdd).toHaveBeenCalledWith('Купить билеты в IMAX');
  });

  test('4. Не позволяет добавить пустую задачу', async () => {
    const user = userEvent.setup();
    const handleAdd = vi.fn();
    render(<TaskForm onAddTask={handleAdd} />);

    await user.type(screen.getByPlaceholderText(/введите новую задачу/i), '   ');
    await user.click(screen.getByRole('button', { name: /добавить/i }));

    expect(handleAdd).not.toHaveBeenCalled();
  });

  test('5. Очищает поле ввода после успешного добавления', async () => {
    const user = userEvent.setup();
    render(<TaskForm onAddTask={vi.fn()} />);

    const input = screen.getByPlaceholderText(/введите новую задачу/i);
    await user.type(input, 'Посмотреть Дюну');
    await user.click(screen.getByRole('button', { name: /добавить/i }));

    expect(input).toHaveValue('');
  });
});