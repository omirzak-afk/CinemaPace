import { useState } from 'react';

// useState: счётчик от 0 до 9
export default function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    if (count < 9) {
      setCount(count + 1);
    }
  };

  return (
    <section className="demo-card">
      <h2 className="demo-card__title">Счётчик 0–9</h2>
      <p className="demo-card__value">{count}</p>
      <div className="flex flex-wrap gap-3">
        <button className="button button--primary" onClick={increase}>Увеличить</button>
        <button className="button button--secondary" onClick={() => setCount(0)}>Сбросить</button>
      </div>
    </section>
  );
}
