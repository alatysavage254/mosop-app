import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  error, 
  icon: Icon,
  placeholder,
  required = false,
  ...props 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="w-full">
      <div className="relative">
        {label && (
          <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${
            isFocused || value 
              ? '-top-2 text-xs bg-dark-950 px-2 text-primary-400' 
              : 'top-3 text-dark-400'
          }`}>
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        
        <div className="relative">
          {Icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400">
              <Icon className="w-5 h-5" />
            </div>
          )}
          
          <input
            type={inputType}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className={`input-field ${Icon ? 'pl-12' : ''} ${type === 'password' ? 'pr-12' : ''} ${
              error ? 'ring-2 ring-red-500' : ''
            }`}
            {...props}
          />
          
          {type === 'password' && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>
      
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;
