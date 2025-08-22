import React, { forwardRef } from 'react';
import { cn } from '../../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outline' | 'ghost';
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
  interactive?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(({
  variant = 'default',
  className,
  children,
  as: Component = 'div',
  interactive = false,
  ...props
}, ref) => {
  const baseClasses = 'rounded-lg transition-all';
  
  const variants = {
    default: 'bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-800 shadow-sm dark:shadow-dark-sm',
    elevated: 'bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-800 shadow-lg dark:shadow-dark-lg',
    outline: 'bg-transparent border border-gray-200 dark:border-gray-800',
    ghost: 'bg-transparent border-none',
  };

  const interactiveClasses = interactive 
    ? 'hover:shadow-md dark:hover:shadow-dark-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 cursor-pointer' 
    : '';

  return (
    <Component
      ref={ref}
      className={cn(baseClasses, variants[variant], interactiveClasses, className)}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : undefined}
      {...props}
    >
      {children}
    </Component>
  );
});

Card.displayName = 'Card';

export default Card;
