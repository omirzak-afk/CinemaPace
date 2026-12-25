import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, it, expect, vi } from 'vitest';
import Counter from '../components/demo/Counter';
import TextToggle from '../components/demo/TextToggle';
import PropsDemo from '../components/demo/PropsDemo';
import EffectDemo from '../components/demo/EffectDemo';

describe('Counter', () => {
  it('увеличивается по нажатию', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    expect(screen.getByText('0')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Увеличить' }));
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('останавливается на 9 и сбрасывается в 0', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    for (let i = 0; i < 12; i++) {
      await user.click(screen.getByRole('button', { name: 'Увеличить' }));
    }
    expect(screen.getByText('9')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Сбросить' }));
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});

describe('TextToggle', () => {
  it('показывает и скрывает текст', async () => {
    const user = userEvent.setup();
    render(<TextToggle />);
    expect(screen.queryByText(/приятного просмотра/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Показать текст' }));
    expect(screen.getByText(/приятного просмотра/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Скрыть текст' }));
    expect(screen.queryByText(/приятного просмотра/i)).not.toBeInTheDocument();
  });
});

describe('PropsDemo', () => {
  it('дочерний компонент передаёт выбор родителю через функцию из props', async () => {
    const user = userEvent.setup();
    render(<PropsDemo />);
    await user.click(screen.getAllByRole('button', { name: 'Выбрать' })[1]);
    expect(screen.getByText('Выбрано: Начало')).toBeInTheDocument();
  });
});

describe('EffectDemo', () => {
  afterEach(() => vi.restoreAllMocks());
  const calls = (log, start) => log.mock.calls.filter(([text]) => text.startsWith(start)).length;

  it('эффекты срабатывают по своим зависимостям', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<EffectDemo />);
    expect([calls(log, 'Без массива'), calls(log, '[]'), calls(log, '[count]')]).toEqual([1, 1, 1]);

    await user.type(screen.getByPlaceholderText('Изменить text'), 'а');
    expect([calls(log, 'Без массива'), calls(log, '[]'), calls(log, '[count]')]).toEqual([2, 1, 1]);

    await user.click(screen.getByRole('button', { name: 'Изменить count' }));
    expect([calls(log, 'Без массива'), calls(log, '[]'), calls(log, '[count]')]).toEqual([3, 1, 2]);
  });
});
