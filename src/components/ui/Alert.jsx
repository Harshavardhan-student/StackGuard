import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const Alert = ({ variant = 'success', title, children }) => {
  const variants = {
    success: 'bg-green-50 border-green-200 text-green-900',
    error: 'bg-red-50 border-red-200 text-red-900',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-900',
    info: 'bg-blue-50 border-blue-200 text-blue-900',
  };

  const iconVariants = {
    success: <CheckCircle2 className="w-5 h-5 text-green-600" />,
    error: <AlertCircle className="w-5 h-5 text-red-600" />,
    warning: <AlertCircle className="w-5 h-5 text-yellow-600" />,
    info: <AlertCircle className="w-5 h-5 text-blue-600" />,
  };

  return (
    <div className={`border rounded-lg p-4 flex gap-3 ${variants[variant]}`}>
      {iconVariants[variant]}
      <div>
        {title && <h4 className="font-medium">{title}</h4>}
        <p className="text-sm">{children}</p>
      </div>
    </div>
  );
};

export default Alert;