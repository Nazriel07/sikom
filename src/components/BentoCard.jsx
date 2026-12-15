export default function BentoCard({
  children,
  variant = 'white',
  className = '',
}) {
  const variantStyles = {
    white: 'border border-[#F0DBD7] bg-white text-[#251916] shadow-[0_6px_22px_rgba(37,25,22,0.04)]',
    periwinkle: 'bg-[#A6331B] text-white shadow-[0_14px_32px_rgba(166,51,27,0.22)]',
    terracotta: 'bg-[#A6331B] text-white shadow-[0_14px_32px_rgba(166,51,27,0.22)]',
    peach: 'border border-[#F0DBD7] bg-[#FBE3DE] text-[#251916]',
    peachTint: 'border border-[#F0DBD7] bg-[#FFF0EE] text-[#251916]',
    dark: 'bg-[#3B2D2A] text-white',
  };

  return (
    <div className={`rounded-2xl sm:rounded-3xl ${variantStyles[variant] || variantStyles.white} ${className}`}>
      {children}
    </div>
  );
}
