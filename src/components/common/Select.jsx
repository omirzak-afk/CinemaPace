import { useId } from 'react';

export default function Select({ label, error, options = [], ...props }) {
  const id = useId();
  return (
    <div className="field">
      {label && <label className="field__label" htmlFor={id}>{label}</label>}
      <select id={id} className={error ? 'field__input field__input--invalid' : 'field__input'} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}
