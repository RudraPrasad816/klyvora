import React, { forwardRef } from 'react';
import { GoogleIcon, MicrosoftIcon, SpinnerIcon } from './Icons';

/**
 * High-craft Social Authentication Button for Google, Microsoft, etc.
 * Fully mobile responsive and dark-mode compliant.
 */
export const SocialButton = forwardRef(function SocialButton(
  {
    provider = 'google',
    children,
    isLoading = false,
    disabled = false,
    onClick,
    size = 'md',
    className = '',
    fullWidth = true,
    ...props
  },
  ref
) {
  const isGoogle = provider.toLowerCase() === 'google';
  const isMicrosoft = provider.toLowerCase() === 'microsoft';

  const sizeStyles = {
    sm: 'px-3 py-2 min-h-[40px] text-xs sm:text-sm gap-2',
    md: 'px-4 py-2.5 sm:py-3 min-h-[44px] text-sm sm:text-base gap-3',
  };

  const defaultIcon = isGoogle ? (
    <GoogleIcon className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
  ) : isMicrosoft ? (
    <MicrosoftIcon className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
  ) : null;

  const defaultText = isGoogle
    ? 'Continue with Google'
    : isMicrosoft
    ? 'Continue with Microsoft'
    : `Continue with ${provider}`;

  const isDisabled = disabled || isLoading;

  return (
    <button
      ref={ref}
      type="button"
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      className={`
        relative inline-flex items-center justify-center
        ${sizeStyles[size] || sizeStyles.md}
        rounded-xl font-medium
        transition-all duration-200 ease-in-out cursor-pointer
        bg-base dark:bg-base-900 
        text-base-800 dark:text-base-100
        border border-base-200 dark:border-base-700
        hover:bg-base-50 dark:hover:bg-base-800/80
        hover:border-base-300 dark:hover:border-base-600
        hover:shadow-sm
        active:scale-[0.99]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30
        ${fullWidth ? 'w-full' : ''}
        ${isDisabled ? 'opacity-60 cursor-not-allowed pointer-events-none' : ''}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <SpinnerIcon className="w-5 h-5 text-base-500" />
      ) : (
        defaultIcon
      )}
      <span className="truncate">{children || defaultText}</span>
    </button>
  );
});
