import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-medium text-stone-600 ml-1">{label}</label>
      <input 
        className={`p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 text-stone-700 placeholder-stone-400 transition-all ${className}`}
        {...props}
      />
    </div>
  );
};