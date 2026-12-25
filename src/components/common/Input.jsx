import { useId } from 'react';

export default function Input({ label, error, ...props }) {
  const id = useId();
  return (
    <div className="field">
      {label && <label className="field__label" htmlFor={id}>{label}</label>}
      <input
        id={id}
        className={error ? 'field__input field__input--invalid' : 'field__input'}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}
