// variant: primary | secondary | danger
export default function Button({ children, variant = 'primary', type = 'button', disabled = false, className = '', onClick }) {
  return (
    <button type={type} disabled={disabled} className={`button button--${variant} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
