const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  className = '',
  ...props
}) => {
  const baseClasses = `
    inline-flex items-center justify-center
    font-semibold rounded-lg
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    active:transform active:scale-95
  `;

  const variantClasses = {
    primary: `
      bg-blue-600 text-white shadow-lg
      hover:bg-blue-700 hover:shadow-xl
      focus:ring-blue-500
    `,
    secondary: `
      bg-slate-200 text-slate-900 shadow-md
      hover:bg-slate-300 hover:shadow-lg
      focus:ring-slate-500
    `,
    success: `
      bg-green-600 text-white shadow-lg
      hover:bg-green-700 hover:shadow-xl
      focus:ring-green-500
    `,
    outline: `
      border-2 border-slate-300 text-slate-700 bg-white shadow-sm
      hover:bg-slate-50 hover:border-slate-400
      focus:ring-slate-500
    `,
  };

  const sizeClasses = {
    small: 'px-3 py-2 text-sm',
    medium: 'px-5 py-3 text-sm',
    large: 'px-6 py-3 text-base'
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <svg 
          className="animate-spin -ml-1 mr-2 h-4 w-4" 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24"
        >
          <circle 
            className="opacity-25" 
            cx="12" 
            cy="12" 
            r="10" 
            stroke="currentColor" 
            strokeWidth="4"
          />
          <path 
            className="opacity-75" 
            fill="currentColor" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;