import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const InputField = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  icon: Icon, 
  error, 
  disabled = false 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

  return (
    <div>
      <label className="block text-sm font-medium text-slate-900 mb-2">
        {label}
      </label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-3 w-5 h-5 text-slate-400" />}
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full bg-slate-50 border rounded-lg ${Icon ? 'pl-10' : 'pl-4'} ${
            type === 'password' ? 'pr-10' : 'pr-4'
          } py-2.5 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all disabled:opacity-50 ${
            error
              ? 'border-red-300 focus:ring-red-200'
              : 'border-slate-200 focus:ring-purple-200'
          }`}
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
      {error && (
        <div className="flex items-center gap-1 mt-2">
          <AlertCircle className="w-4 h-4 text-red-600" />
          <p className="text-xs text-red-600">{error}</p>
        </div>
      )}
    </div>
  );
};

export default InputField;