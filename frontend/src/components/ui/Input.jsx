const Input = ({
  type = "text",
  label,
  subLabel,
  placeholder,
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  icon,
  className = "",
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="flex text-sm font-semibold text-slate-700 mb-3">
          <div className="flex items-center">
            {label}
            {subLabel && (
              <p className="ml-4 mt-1 text-xs text-slate-500">{subLabel}</p>
            )}
          </div>
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full px-4 py-4 rounded-xl border border-slate-200 shadow-sm
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition-all duration-200
            placeholder:text-slate-400
            ${icon ? "pl-12" : ""}
            ${error ? "border-red-500 ring-2 ring-red-200" : ""}
            ${
              disabled
                ? "bg-slate-100 cursor-not-allowed opacity-75"
                : "bg-white hover:shadow-md"
            }
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-2 flex items-center">
          <X size={14} className="mr-1" />
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;