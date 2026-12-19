import React from 'react';

/**
 * Badge component with brand, action, success, error, and neutral variants.
 */
export const Badge = ({
  children,
  variant = 'brand',
  size = 'md',
  className = '',
  ...props
}) => {
  const variants = {
    brand:
      'bg-brand-50 text-brand-700 border-brand-200 dark:bg-brand-900/30 dark:text-brand-300 dark:border-brand-800',
    action:
      'bg-action-50 text-action-800 border-action-200 dark:bg-action-900/30 dark:text-action-300 dark:border-action-800',
    success:
      'bg-success-light/20 text-success-dark border-success/30 dark:bg-success-dark/20 dark:text-success-light dark:border-success/40',
    error:
      'bg-error-light/30 text-error-dark border-error/30 dark:bg-error-dark/20 dark:text-error-light dark:border-error/40',
    neutral:
      'bg-base-100 text-base-700 border-base-200 dark:bg-base-800 dark:text-base-300 dark:border-base-700',
  };

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5 rounded-md',
    md: 'text-xs px-2.5 py-1 rounded-full',
    lg: 'text-sm px-3.5 py-1.5 rounded-full font-medium',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium border
        transition-colors
        ${sizes[size] || sizes.md}
        ${variants[variant] || variants.brand}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
};
