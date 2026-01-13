
import React from 'react';

interface PrimaryButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ 
  onClick, 
  children, 
  disabled = false, 
  className = '', 
  variant = 'primary' 
}) => {
  const baseStyles = "w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all transform active:scale-95 duration-200 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-teal-600 text-white hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none disabled:transform-none",
    secondary: "bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none",
    outline: "bg-transparent border-2 border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 shadow-none"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
