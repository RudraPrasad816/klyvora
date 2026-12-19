import React from 'react';
import { AlertCircleIcon, CheckCircleIcon } from './Icons';

/**
 * Mobile-responsive Alert component for feedback, errors, and notices.
 */
export const Alert = ({
  children,
  title,
  variant = 'info',
  onClose,
  className = '',
  ...props
}) => {
  const variants = {
    info: {
      container:
        'bg-brand-50/70 border-brand-200 text-brand-900 dark:bg-brand-900/20 dark:border-brand-800/60 dark:text-brand-100',
      icon: <AlertCircleIcon className="w-5 h-5 text-brand-500 shrink-0" />,
    },
    success: {
      container:
        'bg-success-light/30 border-success/30 text-success-dark dark:bg-success-dark/20 dark:border-success/40 dark:text-success-light',
      icon: <CheckCircleIcon className="w-5 h-5 text-success shrink-0" />,
    },
    warning: {
      container:
        'bg-action-50 border-action-200 text-action-900 dark:bg-action-900/20 dark:border-action-800 dark:text-action-200',
      icon: <AlertCircleIcon className="w-5 h-5 text-action-500 shrink-0" />,
    },
    error: {
      container:
        'bg-error-light/40 border-error/30 text-error-dark dark:bg-error-dark/20 dark:border-error/40 dark:text-error-light',
      icon: <AlertCircleIcon className="w-5 h-5 text-error shrink-0" />,
    },
  };

  const current = variants[variant] || variants.info;

  return (
    <div
      role="alert"
      className={`
        p-4 rounded-xl border flex items-start gap-3 text-sm
        transition-all duration-200
        ${current.container}
        ${className}
      `}
      {...props}
    >
      <div className="pt-0.5">{current.icon}</div>
      <div className="flex-1">
        {title && <h4 className="font-semibold mb-0.5">{title}</h4>}
        <div className="leading-relaxed">{children}</div>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="p-1 -mr-1 -mt-1 rounded-lg opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5 transition-opacity"
          aria-label="Dismiss alert"
        >
          <span className="text-base font-bold leading-none">&times;</span>
        </button>
      )}
    </div>
  );
};
