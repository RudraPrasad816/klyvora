import React, { forwardRef, useId } from 'react';
import { CheckIcon } from './Icons';

/**
 * Mobile-responsive and accessible Checkbox component.
 */
export const Checkbox = forwardRef(function Checkbox(
  {
    label,
    description,
    id,
    name,
    checked,
    defaultChecked,
    onChange,
    disabled = false,
    required = false,
    error,
    className = '',
    ...props
  },
  ref
) {
  const generatedId = useId();
  const checkboxId = id || name || generatedId;

  return (
    <div className={`flex items-start gap-3 select-none ${className}`}>
      <div className="relative flex items-center justify-center pt-0.5">
        <input
          ref={ref}
          id={checkboxId}
          name={name}
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className="peer sr-only"
          {...props}
        />
        <label
          htmlFor={checkboxId}
          className={`
            w-5 h-5 rounded-md border flex items-center justify-center
            transition-all duration-150 cursor-pointer
            bg-base dark:bg-base-900
            ${
              error
                ? 'border-error ring-1 ring-error'
                : 'border-base-300 dark:border-base-700 peer-hover:border-brand-500'
            }
            peer-checked:bg-brand-500 peer-checked:border-brand-500 peer-checked:text-white
            peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/40 peer-focus-visible:ring-offset-2
            ${disabled ? 'opacity-50 cursor-not-allowed bg-base-100 dark:bg-base-800' : ''}
          `}
        >
          <CheckIcon className="w-3.5 h-3.5 opacity-0 peer-checked:opacity-100 text-white stroke-[3] transition-opacity" />
        </label>
      </div>

      {(label || description) && (
        <label
          htmlFor={checkboxId}
          className={`text-xs sm:text-sm cursor-pointer ${
            disabled ? 'opacity-60 cursor-not-allowed' : ''
          }`}
        >
          {label && (
            <span className="font-medium text-base-700 dark:text-base-300">
              {label}
              {required && <span className="text-error ml-1">*</span>}
            </span>
          )}
          {description && (
            <p className="text-xs text-base-500 dark:text-base-400 mt-0.5">
              {description}
            </p>
          )}
        </label>
      )}
    </div>
  );
});
