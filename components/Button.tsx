
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  disabled,
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border";
  
  const variants = {
    // Menambahkan border abu-abu gelap (border-gray-600) pada setiap varian
    primary: "bg-black text-white hover:bg-gray-800 shadow-sm border-gray-600",
    secondary: "bg-white text-gray-900 border-gray-400 hover:bg-gray-50",
    outline: "bg-transparent border-gray-600 text-black hover:bg-black hover:text-white",
    danger: "bg-red-500 text-white hover:bg-red-600 border-red-700"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
      ) : null}
      {children}
    </button>
  );
};
