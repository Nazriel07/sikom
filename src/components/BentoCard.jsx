export default function BentoCard({
  children,
  variant = 'white',
  className = '',
}) {
  const variantStyles = {
    white: 'border border-[#E6E8EF] bg-white text-[#18191D] shadow-[0_8px_24px_rgba(24,25,29,0.04)]',
    periwinkle: 'bg-[#7D78E8] text-white shadow-[0_14px_32px_rgba(125,120,232,0.22)]',
    peach: 'bg-[#F79B59] text-[#18191D]',
    peachTint: 'bg-[#FFF1E6] text-[#18191D]',
    dark: 'bg-[#1E2025] text-white',
  };

  return (
    <div className={`rounded-2xl sm:rounded-3xl ${variantStyles[variant] || variantStyles.white} ${className}`}>
      {children}
    </div>
  );
}
