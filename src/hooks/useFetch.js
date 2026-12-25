import { useState, useEffect, useRef, useCallback } from 'react';

// Загружает данные. source — функция запроса (получает AbortSignal) или строка с URL.
export function useFetch(source, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [revision, setRevision] = useState(0);
  const sourceRef = useRef(source);
  useEffect(() => { sourceRef.current = source; }, [source]);
  const url = typeof source === 'string' ? source : null;
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError(null);
    setData(null);
    async function load() {
      try {
        const current = sourceRef.current;
        let result;
        if (typeof current === 'function') result = await current(controller.signal);
        else {
          const response = await fetch(current, { signal: controller.signal });
          if (!response.ok) throw new Error(`Ошибка сервера: ${response.status} ${response.statusText || ''}`);
          result = await response.json();
        }
        if (active) setData(result);
      } catch (err) {
        if (active && err.name !== 'AbortError') setError(err.message || 'Не удалось загрузить данные');
      } finally { if (active) setLoading(false); }
    }
    load();
    return () => { active = false; controller.abort(); };
    // dependencies задаются вызывающей страницей, как у useEffect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, revision, ...dependencies]);
  const refetch = useCallback(() => setRevision(n => n + 1), []);
  return { data, loading, error, refetch };
}
