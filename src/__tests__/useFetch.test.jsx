import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useFetch } from '../hooks/useFetch';

describe('useFetch', () => {
  it('сначала loading, потом данные', async () => {
    const request = vi.fn().mockResolvedValue(['Попкорн']);
    const { result } = renderHook(() => useFetch(request));
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual(['Попкорн']);
    expect(result.current.error).toBeNull();
  });

  it('показывает ошибку и загружает данные после refetch', async () => {
    const request = vi.fn()
      .mockRejectedValueOnce(new Error('Нет сети'))
      .mockResolvedValueOnce(['Начос']);
    const { result } = renderHook(() => useFetch(request));
    await waitFor(() => expect(result.current.error).toBe('Нет сети'));
    act(() => result.current.refetch());
    await waitFor(() => expect(result.current.data).toEqual(['Начос']));
    expect(result.current.error).toBeNull();
  });
});
