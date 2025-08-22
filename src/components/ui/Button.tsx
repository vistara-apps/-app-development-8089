import React, { forwardRef } from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  className,
  children,
  isLoading,
  loadingText,
  leftIcon,
  rightIcon,
  disabled,
  type = 'button',
  ...props
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:ring-primary-500 dark:focus:ring-primary-400',
    secondary: 'bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700 focus:ring-secondary-500 dark:focus:ring-secondary-400',
    outline: 'border border-gray-300 dark:border-gray-700 bg-white dark:bg-transparent text-text-primary dark:text-text-primary-dark hover:bg-gray-50 dark:hover:bg-gray-800 focus:ring-primary-500',
    ghost: 'text-text-primary dark:text-text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-primary-500',
    destructive: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus:ring-red-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-caption',
    md: 'px-4 py-2 text-body',
    lg: 'px-6 py-3 text-body-lg',
  };

  const isDisabled = disabled || isLoading;
  const content = isLoading ? (loadingText || children) : children;

  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        baseClasses, 
        variants[variant], 
        sizes[size], 
        isLoading && 'relative', 
        className
      )}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      {...props}
    >
      {leftIcon && <span className={cn("mr-2", isLoading && "opacity-0")}>{leftIcon}</span>}
      {content}
      {rightIcon && <span className={cn("ml-2", isLoading && "opacity-0")}>{rightIcon}</span>}
      
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg 
            className="animate-spin h-5 w-5" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle 
              className="opacity-25" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4"
            />
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
