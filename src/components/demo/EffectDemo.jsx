import { useEffect, useState } from 'react';

// useEffect: три варианта массива зависимостей. Результат виден в консоли (F12)
export default function EffectDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  useEffect(() => {
    console.log('Без массива: после каждого рендера');
  });

  useEffect(() => {
    console.log('[]: один раз, при появлении компонента');
  }, []);

  useEffect(() => {
    console.log('[count]: count изменился и равен', count);
  }, [count]);

  return (
    <section className="demo-card">
      <h2 className="demo-card__title">useEffect и зависимости</h2>
      <p className="demo-card__value">{count}</p>
      <div className="flex flex-wrap gap-3">
        <button className="button button--primary" onClick={() => setCount(count + 1)}>Изменить count</button>
        <input
          className="field__input min-w-36 flex-1"
          placeholder="Изменить text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <ul className="mt-5 grid list-disc gap-2 pl-5 text-sm text-secondary">
        <li><b>Без массива:</b> срабатывает и на кнопку, и на ввод текста.</li>
        <li><b>[]:</b> срабатывает один раз, при загрузке. Так же работает [0], потому что 0 не меняется.</li>
        <li><b>[count]:</b> срабатывает на кнопку, а на ввод текста нет.</li>
      </ul>
    </section>
  );
}
