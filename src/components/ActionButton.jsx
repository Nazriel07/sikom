export default function ActionButton({
  children,
  variant = 'dark',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
}) {
  const variantStyles = {
    dark: 'bg-[#1E2025] text-white hover:bg-[#2B2E36]',
    peach: 'bg-[#F79B59] text-[#18191D] hover:brightness-105',
    white: 'bg-white text-[#18191D] hover:bg-[#F6F6F9]',
    outline: 'border border-[#E6E8EF] bg-white text-[#18191D] hover:bg-[#F6F6F9]',
    periwinkle: 'bg-[#7D78E8] text-white hover:brightness-105',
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
