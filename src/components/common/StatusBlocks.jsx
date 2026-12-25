import Button from './Button';

export function Loader({ text = 'Загрузка данных...' }) {
  return <div className="p-10 text-center text-secondary">{text}</div>;
}

export function ErrorMessage({ message = 'Произошла ошибка', onRetry }) {
  return (
    <div className="rounded-lg border border-red-600 bg-card p-7 text-center">
      <p className="mb-3 text-red-500">{message}</p>
      {onRetry && <Button onClick={onRetry}>Повторить</Button>}
    </div>
  );
}

export function EmptyState({ message = 'Ничего не найдено', action }) {
  return (
    <div className="p-10 text-center text-secondary">
      <p className="mb-4">{message}</p>
      {action}
    </div>
  );
}
