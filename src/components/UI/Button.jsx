export default function Button({
  text,
  children,
  onClick,
  isDisabled = false,
  className = '',
  variant = 'theme',   
  type = 'button',
}) {
  const variantClass = {
    theme: 'theme-btn',
    hero: 'hero-btn',
    buy: 'buy-btn',
    confirm: 'confirm-btn',
    outline: 'btn-outline',
    danger: 'btn-danger',
  }[variant] || 'theme-btn';

  return (
    <button
      type={type}
      className={`${variantClass} ${className}`.trim()}
      onClick={onClick}
      disabled={isDisabled}
    >
      {text || children}
    </button>
  );
}