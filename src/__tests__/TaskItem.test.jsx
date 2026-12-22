import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect, vi } from 'vitest';
import TaskItem from '../components/lab11/TaskItem';

describe('TaskItem', () => {
  const sampleTask = { id: 1, title: 'Тестовая задача', completed: false };

  test('6. Отображает название задачи на странице', () => {
    render(<TaskItem task={sampleTask} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Тестовая задача')).toBeInTheDocument();
  });

  test('7. Вызывает onDelete при клике на кнопку «Удалить»', async () => {
    const user = userEvent.setup();
    const handleDelete = vi.fn();
    render(<TaskItem task={sampleTask} onToggle={vi.fn()} onDelete={handleDelete} />);

    await user.click(screen.getByRole('button', { name: /удалить/i }));
    expect(handleDelete).toHaveBeenCalledWith(1);
  });

  test('8. Вызывает onToggle при клике на checkbox', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();
    render(<TaskItem task={sampleTask} onToggle={handleToggle} onDelete={vi.fn()} />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(handleToggle).toHaveBeenCalledWith(1);
  });
});