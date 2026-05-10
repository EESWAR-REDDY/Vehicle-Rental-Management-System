import { forwardRef } from 'react';

const variants = {
  primary:
    'bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-700 dark:hover:bg-navy-600 shadow-sm',
  secondary:
    'bg-white text-navy-900 border border-slate-200 hover:bg-slate-50 dark:bg-navy-900 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-navy-800',
  ghost: 'bg-transparent text-navy-900 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-navy-800/80',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
};

export const Button = forwardRef(function Button(
  { className = '', variant = 'primary', size = 'md', type = 'button', disabled, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
});
