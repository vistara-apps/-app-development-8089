import React from 'react';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface TransactionStatusIndicatorProps {
  variant: 'pending' | 'success' | 'failed';
  message?: string;
  className?: string;
}

const TransactionStatusIndicator: React.FC<TransactionStatusIndicatorProps> = ({
  variant,
  message,
  className,
}) => {
  const configs = {
    pending: {
      icon: Clock,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
      label: 'Processing',
      ariaLabel: 'Transaction is processing',
    },
    success: {
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800',
      label: 'Completed',
      ariaLabel: 'Transaction completed successfully',
    },
    failed: {
      icon: XCircle,
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800',
      label: 'Failed',
      ariaLabel: 'Transaction failed',
    },
  };

  const config = configs[variant];
  const Icon = config.icon;

  return (
    <div 
      className={cn(
        "flex items-center space-x-3 p-3 rounded-lg border transition-colors",
        config.bgColor,
        config.borderColor,
        className
      )}
      role="status"
      aria-label={config.ariaLabel}
    >
      <Icon className={cn("h-5 w-5", config.color)} aria-hidden="true" />
      <div>
        <div className={cn("font-medium", config.color)}>{config.label}</div>
        {message && (
          <div className="text-caption text-text-secondary dark:text-text-secondary-dark">{message}</div>
        )}
      </div>
    </div>
  );
};

export default TransactionStatusIndicator;
