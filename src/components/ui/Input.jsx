import React, { forwardRef, useId } from 'react';
import { Label } from './Label';
import { AlertCircleIcon } from './Icons';

/**
 * Mobile-responsive Input component styled with index.css Tailwind tokens.
 * Automatically adapts padding for left/right icon slots and includes accessible
 * error and helper text rendering.
 */
export const Input = forwardRef(function Input(
  {
    label,
    id,
    name,
    type = 'text',
    placeholder,
    value,
    defaultValue,
    onChange,
    onBlur,
    onFocus,
    error,
    hint,
    leftIcon,
    rightIcon,
    size = 'md',
    fullWidth = true,
    disabled = false,
    readOnly = false,
    required = false,
    className = '',
    inputClassName = '',
    wrapperClassName = '',
    autoComplete,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  // Sizing variants
  const sizeStyles = {
    sm: 'text-xs py-2 px-3',
    md: 'text-base sm:text-sm py-2.5 sm:py-2.5 px-3.5',
    lg: 'text-base py-3 sm:py-3.5 px-4',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-5 h-5',
  };

  const hasLeftIcon = Boolean(leftIcon);
  const hasRightIcon = Boolean(rightIcon);

  return (
    <div className={`${fullWidth ? 'w-full' : 'inline-block'} ${className}`}>
      {label && (
        <Label htmlFor={inputId} required={required}>
          {label}
        </Label>
      )}

      <div className={`relative flex items-center ${wrapperClassName}`}>
        {hasLeftIcon && (
          <div
            className={`absolute left-3.5 flex items-center justify-center pointer-events-none transition-colors text-base-400 ${
              error ? 'text-error' : 'group-focus-within:text-brand-500'
            }`}
            aria-hidden="true"
          >
            {React.isValidElement(leftIcon)
              ? React.cloneElement(leftIcon, {
                  className: `${iconSizes[size]} ${leftIcon.props.className || ''}`,
                })
              : leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          name={name}
          type={type}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error ? errorId : hint ? hintId : undefined
          }
          className={`
            w-full rounded-xl transition-all duration-200 outline-none
            bg-base dark:bg-base-900 
            text-base-900 dark:text-base-100 
            placeholder:text-base-400 dark:placeholder:text-base-500
            min-h-[44px]
            ${sizeStyles[size] || sizeStyles.md}
            ${hasLeftIcon ? 'pl-10 sm:pl-10' : 'pl-3.5 sm:pl-4'}
            ${hasRightIcon ? 'pr-10 sm:pr-10' : 'pr-3.5 sm:pr-4'}
            ${
              error
                ? 'border-2 border-error focus:border-error focus:ring-4 focus:ring-error/15'
                : 'border border-base-300 dark:border-base-700 hover:border-base-400 dark:hover:border-base-600 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-4 focus:ring-brand-500/15'
            }
            ${
              disabled
                ? 'opacity-60 cursor-not-allowed bg-base-100 dark:bg-base-800'
                : ''
            }
            ${inputClassName}
          `}
          {...props}
        />

        {hasRightIcon && (
          <div
            className="absolute right-3.5 flex items-center justify-center text-base-400"
            aria-hidden="true"
          >
            {React.isValidElement(rightIcon)
              ? React.cloneElement(rightIcon, {
                  className: `${iconSizes[size]} ${rightIcon.props.className || ''}`,
                })
              : rightIcon}
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && typeof error === 'string' && (
        <div
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 mt-1.5 text-xs text-error font-medium animate-fadeIn"
        >
          <AlertCircleIcon className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Helper / Hint Text */}
      {!error && hint && (
        <p
          id={hintId}
          className="mt-1.5 text-xs text-base-500 dark:text-base-400"
        >
          {hint}
        </p>
      )}
    </div>
  );
});
