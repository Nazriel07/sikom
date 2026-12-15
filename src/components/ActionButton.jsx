export default function ActionButton({
  children,
  variant = 'dark',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
}) {
  const variantStyles = {
    dark: 'bg-[#291D1A] text-white hover:bg-[#3B2D2A]',
    peach: 'bg-[#A6331B] text-white hover:bg-[#C84B31]',
    primary: 'bg-[#A6331B] text-white hover:bg-[#C84B31]',
    white: 'bg-white text-[#251916] hover:bg-[#FFF0EE]',
    outline: 'border border-[#E0BFB9] bg-white text-[#251916] hover:bg-[#FFF0EE]',
    periwinkle: 'bg-[#A6331B] text-white hover:bg-[#C84B31]',
  };

  const stateStyle = disabled
    ? 'cursor-not-allowed opacity-45'
    : 'transition-transform hover:-translate-y-0.5';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold sm:text-sm ${variantStyles[variant] || variantStyles.dark} ${stateStyle} ${className}`}
    >
      {children}
    </button>
  );
}
