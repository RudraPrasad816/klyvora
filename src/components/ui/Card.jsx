import React from 'react';

/**
 * Mobile-responsive Card container and subcomponents using index.css tokens.
 */
export const Card = ({
  children,
  className = '',
  as: Component = 'div',
  ...props
}) => {
  return (
    <Component
      className={`
        bg-base dark:bg-base-900 
        border border-base-200 dark:border-base-800 
        rounded-2xl sm:rounded-3xl 
        shadow-sm hover:shadow-md 
        transition-all duration-200 
        ${className}
      `}
      {...props}
    >
      {children}
    </Component>
  );
};

export const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`p-6 sm:p-8 pb-4 sm:pb-4 ${className}`} {...props}>
    {children}
  </div>
);

export const CardTitle = ({
  children,
  as: Component = 'h3',
  className = '',
  ...props
}) => (
  <Component
    className={`text-xl sm:text-2xl font-bold tracking-tight text-base-900 dark:text-base-100 ${className}`}
    {...props}
  >
    {children}
  </Component>
);

export const CardDescription = ({ children, className = '', ...props }) => (
  <p
    className={`text-sm text-base-500 dark:text-base-400 mt-1.5 leading-relaxed ${className}`}
    {...props}
  >
    {children}
  </p>
);

export const CardContent = ({ children, className = '', ...props }) => (
  <div className={`p-6 sm:p-8 pt-2 sm:pt-2 ${className}`} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '', ...props }) => (
  <div
    className={`p-6 sm:p-8 pt-0 sm:pt-0 flex items-center justify-between border-t border-base-100 dark:border-base-800/60 mt-4 ${className}`}
    {...props}
  >
    {children}
  </div>
);
