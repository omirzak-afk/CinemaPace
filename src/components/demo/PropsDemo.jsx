import { useState } from 'react';

// Дочерний компонент: получает данные и функцию через props
function MovieInfo({ title, price, onBuy }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <span>{title}: {price} ₸</span>
      <button className="button button--secondary" onClick={() => onBuy(title)}>Выбрать</button>
    </div>
  );
}

// Родительский компонент: хранит состояние и передаёт props вниз
export default function PropsDemo() {
  const [selected, setSelected] = useState('ничего');

  return (
    <section className="demo-card">
      <h2 className="demo-card__title">Props: от родителя к дочернему</h2>
      <MovieInfo title="Интерстеллар" price={1500} onBuy={setSelected} />
      <MovieInfo title="Начало" price={1800} onBuy={setSelected} />
      <p className="demo-card__text">Выбрано: {selected}</p>
    </section>
  );
}
