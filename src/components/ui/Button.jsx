import React from 'react';
import { Loader } from 'lucide-react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  loading = false, 
  className = '' 
}) => {
  const baseClasses = 'w-full font-medium py-2.5 rounded-lg transition-all flex items-center justify-center gap-2';
  const variants = {
    primary: 'bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50',
    secondary: 'bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-50',
    outline: 'bg-slate-100 text-slate-900 hover:bg-slate-200 disabled:opacity-50',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {loading && <Loader className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
};

export default Button;  