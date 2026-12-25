import { useState } from 'react';

// useState: текст появляется по нажатию
export default function TextToggle() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <section className="demo-card">
      <h2 className="demo-card__title">Текст по нажатию</h2>
      <button className="button button--primary" onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Скрыть текст' : 'Показать текст'}
      </button>
      {isVisible && <p className="demo-card__text">Приятного просмотра в CinemaPace!</p>}
    </section>
  );
}
