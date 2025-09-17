const TextArea = ({
  label,
  placeholder,
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  rows = 4,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        className={`
          w-full px-4 py-4 rounded-xl border border-slate-200 shadow-sm
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          transition-all duration-200 resize-vertical
          placeholder:text-slate-400
          ${error ? 'border-red-500 ring-2 ring-red-200' : ''}
          ${disabled ? 'bg-slate-100 cursor-not-allowed opacity-75' : 'bg-white hover:shadow-md'}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-red-500 text-sm mt-2 flex items-center">
          <X size={14} className="mr-1" />
          {error}
        </p>
      )}
    </div>
  );
};

export default TextArea;