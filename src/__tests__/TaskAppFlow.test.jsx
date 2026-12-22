import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect } from 'vitest';
import TasksPage from '../pages/TasksPage';

describe('Task Manager Integration & Filters', () => {
  test('9. Показывает «Задач пока нет» при пустом списке', () => {
    render(<TasksPage />);
    expect(screen.getByText(/задач пока нет/i)).toBeInTheDocument();
  });

  test('10–12. Фильтры All, Active и Completed корректно работают для 3 задач', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);

    const input = screen.getByPlaceholderText(/введите новую задачу/i);
    const addBtn = screen.getByRole('button', { name: /добавить/i });

    await user.type(input, 'Задача 1');
    await user.click(addBtn);
    await user.type(input, 'Задача 2');
    await user.click(addBtn);
    await user.type(input, 'Задача 3');
    await user.click(addBtn);

    
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]);

    
    await user.click(screen.getByRole('button', { name: 'Active' }));
    expect(screen.queryByText('Задача 1')).not.toBeInTheDocument();
    expect(screen.getByText('Задача 2')).toBeInTheDocument();
    expect(screen.getByText('Задача 3')).toBeInTheDocument();

    
    await user.click(screen.getByRole('button', { name: 'Completed' }));
    expect(screen.getByText('Задача 1')).toBeInTheDocument();
    expect(screen.queryByText('Задача 2')).not.toBeInTheDocument();

    
    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getByText('Задача 1')).toBeInTheDocument();
    expect(screen.getByText('Задача 2')).toBeInTheDocument();
    expect(screen.getByText('Задача 3')).toBeInTheDocument();
  });

  test('13. Полный пользовательский сценарий (Дополнительное задание)', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);

    
    await user.type(screen.getByPlaceholderText(/введите новую задачу/i), 'Learn React Testing');
    await user.click(screen.getByRole('button', { name: /добавить/i }));
    expect(screen.getByText('Learn React Testing')).toBeInTheDocument();

    
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Completed' }));
    expect(screen.getByText('Learn React Testing')).toBeInTheDocument();

    
    await user.click(screen.getByRole('button', { name: /удалить/i }));
    expect(screen.queryByText('Learn React Testing')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getByText(/задач пока нет/i)).toBeInTheDocument();
  });
});