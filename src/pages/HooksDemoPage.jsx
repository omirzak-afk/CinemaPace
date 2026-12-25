import Counter from '../components/demo/Counter';
import TextToggle from '../components/demo/TextToggle';
import PropsDemo from '../components/demo/PropsDemo';
import EffectDemo from '../components/demo/EffectDemo';

export default function HooksDemoPage() {
  return (
    <div>
      <h1 className="page__title">Props, useState и useEffect</h1>
      <p className="page__intro">Короткие примеры к защите. Для useEffect откройте консоль браузера (F12).</p>
      <div className="grid gap-5 md:grid-cols-2">
        <Counter />
        <TextToggle />
        <PropsDemo />
        <EffectDemo />
      </div>
    </div>
  );
}
