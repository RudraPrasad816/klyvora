import React, { forwardRef } from 'react';
import { SpinnerIcon } from './Icons';

/**
 * Mobile-responsive Button component aligned with index.css 60-30-10 theme tokens.
 * Supports brand (teal), action (amber), outline, ghost, and danger variants.
 */
export const Button = forwardRef(function Button(
  {
    children,
    type = 'button',
    variant = 'brand',
    size = 'md',
    fullWidth = false,
    isLoading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    className = '',
    onClick,
    ...props
  },
  ref
) {
  // Variant styles based on index.css design tokens
  const variants = {
    brand:
      'bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white shadow-sm hover:shadow-md hover:shadow-brand-500/20 focus-visible:ring-brand-500/40',
    action:
      'bg-action-500 hover:bg-action-600 active:bg-action-700 text-base-950 font-semibold shadow-sm hover:shadow-md hover:shadow-action-500/20 focus-visible:ring-action-500/40',
    secondary:
      'bg-base-100 dark:bg-base-800 hover:bg-base-200 dark:hover:bg-base-700 text-base-900 dark:text-base-100 border border-base-200 dark:border-base-700 focus-visible:ring-base-400',
    outline:
      'bg-transparent hover:bg-base-100 dark:hover:bg-base-800 text-base-900 dark:text-base-100 border border-base-300 dark:border-base-700 hover:border-base-400 dark:hover:border-base-600 focus-visible:ring-brand-500/40',
    ghost:
      'bg-transparent hover:bg-base-100 dark:hover:bg-base-800 text-base-700 dark:text-base-300 hover:text-base-900 dark:hover:text-base-100 focus-visible:ring-brand-500/40',
    danger:
      'bg-error hover:bg-error-dark active:bg-error-dark text-white shadow-sm hover:shadow-md focus-visible:ring-error/40',
  };

  // Sizing variants with responsive mobile touch target assurance
  const sizes = {
    sm: 'text-xs py-1.5 px-3 min-h-[36px] rounded-lg gap-1.5',
    md: 'text-sm py-2.5 px-4 min-h-[44px] rounded-xl gap-2 font-medium',
    lg: 'text-base py-3 sm:py-3.5 px-6 min-h-[48px] rounded-xl gap-2.5 font-semibold',
    icon: 'p-2.5 min-h-[40px] min-w-[40px] rounded-xl justify-center',
  };

  const isDisabled = disabled || isLoading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      onClick={isDisabled ? undefined : onClick}
      className={`
        relative inline-flex items-center justify-center
        font-sans transition-all duration-200 ease-in-out
        select-none cursor-pointer outline-none
        focus-visible:ring-4 focus-visible:outline-none
        active:scale-[0.98]
        ${fullWidth ? 'w-full' : ''}
        ${sizes[size] || sizes.md}
        ${variants[variant] || variants.brand}
        ${
          isDisabled
            ? 'opacity-60 cursor-not-allowed pointer-events-none shadow-none transform-none'
            : ''
        }
        ${className}
      `}
      {...props}
    >
      {/* Loading state spinner */}
      {isLoading && (
        <SpinnerIcon
          className={`shrink-0 ${
            size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'
          }`}
        />
      )}

      {/* Left Icon (hidden while loading) */}
      {!isLoading && leftIcon && (
        <span className="shrink-0 flex items-center justify-center" aria-hidden="true">
          {leftIcon}
        </span>
      )}

      {/* Button content */}
      <span className="truncate">{children}</span>

      {/* Right Icon */}
      {!isLoading && rightIcon && (
        <span className="shrink-0 flex items-center justify-center" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  );
});
