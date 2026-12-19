import React from 'react';

/**
 * Divider with optional centered badge text.
 */
export const Divider = ({
  children,
  spacing = 'md',
  className = '',
  lineClassName = '',
  ...props
}) => {
  const spacingStyles = {
    none: 'my-0',
    xs: 'my-2',
    sm: 'my-3',
    md: 'my-6',
  };
  const marginClass = spacingStyles[spacing] || spacingStyles.md;

  if (!children) {
    return (
      <hr
        className={`${marginClass} border-0 border-t border-base-200 dark:border-base-800 ${className}`}
        {...props}
      />
    );
  }

  return (
    <div
      className={`relative ${marginClass} flex items-center justify-center ${className}`}
      {...props}
    >
      <div
        className={`absolute inset-0 flex items-center ${lineClassName}`}
        aria-hidden="true"
      >
        <div className="w-full border-t border-base-200 dark:border-base-800" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-base dark:bg-base-950 px-3 py-0.5 text-base-400 dark:text-base-500 font-medium tracking-wider">
          {children}
        </span>
      </div>
    </div>
  );
};
