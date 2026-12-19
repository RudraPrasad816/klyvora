import React, { useState, forwardRef, useId } from 'react';
import { Label } from './Label';
import { EyeIcon, EyeOffIcon, LockIcon, AlertCircleIcon } from './Icons';

/**
 * Mobile-responsive Password field with an interactive show/hide Eye toggle button.
 * Optional password strength meter and left lock icon support.
 */
export const PasswordInput = forwardRef(function PasswordInput(
  {
    label,
    id,
    name = 'password',
    value,
    defaultValue,
    onChange,
    onBlur,
    onFocus,
    placeholder = '••••••••',
    error,
    hint,
    leftIcon = <LockIcon />,
    showStrengthMeter = false,
    size = 'md',
    fullWidth = true,
    disabled = false,
    required = false,
    className = '',
    inputClassName = '',
    autoComplete = 'current-password',
    ...props
  },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const togglePasswordVisibility = (e) => {
    e.preventDefault();
    if (disabled) return;
    setShowPassword((prev) => !prev);
  };

  // Calculate password strength if enabled
  const getStrength = (pwd = '') => {
    if (!pwd) return { score: 0, text: '', color: 'bg-base-200' };
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    switch (score) {
      case 1:
        return { score: 1, text: 'Weak', color: 'bg-error', textColor: 'text-error' };
      case 2:
        return { score: 2, text: 'Fair', color: 'bg-warning', textColor: 'text-warning' };
      case 3:
        return { score: 3, text: 'Good', color: 'bg-brand-500', textColor: 'text-brand-500' };
      case 4:
        return { score: 4, text: 'Strong', color: 'bg-success', textColor: 'text-success' };
      default:
        return { score: 0, text: 'Too short', color: 'bg-base-300', textColor: 'text-base-400' };
    }
  };

  const strength = showStrengthMeter && typeof value === 'string' ? getStrength(value) : null;

  const sizeStyles = {
    sm: 'text-xs py-2 px-3',
    md: 'text-base sm:text-sm py-2.5 sm:py-2.5 px-3.5',
    lg: 'text-base py-3 sm:py-3.5 px-4',
  };

  const hasLeftIcon = Boolean(leftIcon);

  return (
    <div className={`${fullWidth ? 'w-full' : 'inline-block'} ${className}`}>
      {label && (
        <Label htmlFor={inputId} required={required}>
          {label}
        </Label>
      )}

      <div className="relative flex items-center">
        {hasLeftIcon && (
          <div
            className={`absolute left-3.5 flex items-center justify-center pointer-events-none transition-colors text-base-400 ${
              error ? 'text-error' : ''
            }`}
            aria-hidden="true"
          >
            {React.isValidElement(leftIcon)
              ? React.cloneElement(leftIcon, {
                  className: `w-5 h-5 ${leftIcon.props.className || ''}`,
                })
              : leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          name={name}
          type={showPassword ? 'text' : 'password'}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={`
            w-full rounded-xl transition-all duration-200 outline-none
            bg-base dark:bg-base-900 
            text-base-900 dark:text-base-100 
            placeholder:text-base-400 dark:placeholder:text-base-500
            min-h-[44px]
            ${sizeStyles[size] || sizeStyles.md}
            ${hasLeftIcon ? 'pl-10 sm:pl-10' : 'pl-3.5 sm:pl-4'}
            pr-11 sm:pr-12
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

        {/* Eye Toggle Button */}
        <button
          type="button"
          onClick={togglePasswordVisibility}
          disabled={disabled}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          title={showPassword ? 'Hide password' : 'Show password'}
          className={`
            absolute right-2 sm:right-2.5 p-1.5 rounded-lg
            text-base-400 hover:text-base-700 dark:hover:text-base-200
            hover:bg-base-100 dark:hover:bg-base-800
            focus:outline-none focus:ring-2 focus:ring-brand-500/30
            transition-colors duration-150
            flex items-center justify-center
            ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          {showPassword ? (
            <EyeOffIcon className="w-5 h-5 transition-transform hover:scale-105" />
          ) : (
            <EyeIcon className="w-5 h-5 transition-transform hover:scale-105" />
          )}
        </button>
      </div>

      {/* Password Strength Indicator */}
      {showStrengthMeter && value && (
        <div className="mt-2 space-y-1">
          <div className="flex gap-1 h-1.5 w-full">
            {[1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`flex-1 h-full rounded-full transition-colors duration-300 ${
                  level <= strength.score ? strength.color : 'bg-base-200 dark:bg-base-800'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between items-center text-[11px] text-base-500">
            <span>Strength: <span className={`font-medium ${strength.textColor}`}>{strength.text}</span></span>
            <span>Use 8+ chars with mix of letters & numbers</span>
          </div>
        </div>
      )}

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
