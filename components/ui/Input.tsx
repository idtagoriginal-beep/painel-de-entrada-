import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, className = '', ...props }) => {
  return (
    <div className="w-full mb-5">
      <label className="block text-sm font-semibold text-slate-700 mb-2 tracking-wide">
        {label}
      </label>
      <div className="relative group">
        <input
          className={`
            w-full px-4 py-3.5 rounded-xl border bg-slate-50 text-slate-900 font-medium
            placeholder-slate-400 
            focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 focus:bg-white
            transition-all duration-300 ease-out
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20 bg-red-50/10' : 'border-slate-200 hover:border-slate-300'}
            ${className}
          `}
          {...props}
        />
        {icon && (
          <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${error ? 'text-red-400' : 'text-slate-400 group-focus-within:text-brand-500'}`}>
            {icon}
          </div>
        )}
      </div>
      {error && (
        <div className="mt-2 flex items-center text-xs text-red-600 animate-fadeIn font-medium">
          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
};