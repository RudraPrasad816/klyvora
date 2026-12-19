import React from 'react';

/**
 * Accessible form label component supporting required indicators and sub-labels.
 */
export const Label = ({
  children,
  htmlFor,
  required = false,
  className = '',
  optionalText,
  ...props
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-xs sm:text-sm font-medium text-base-800 dark:text-base-200 mb-1.5 transition-colors select-none ${className}`}
      {...props}
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {required && (
          <span
            className="text-error font-semibold text-xs"
            title="Required"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </span>
      {optionalText && (
        <span className="text-xs text-base-500 font-normal ml-1">
          ({optionalText})
        </span>
      )}
    </label>
  );
};
