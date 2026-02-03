export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false,
  className = ''
}) {
  return (
    <button
      className={`game-button ${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="button-content">{children}</span>
      <span className="button-glow"></span>
    </button>
  );
}