import { forwardRef } from 'react';

export const Select = forwardRef(function Select({ label, error, id, children, className = '', ...rest }, ref) {
  const sid = id || rest.name;
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={sid} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={sid}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-900/15 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-500/20 ${
          error ? 'border-red-500' : 'border-slate-200'
        } ${className}`}
        {...rest}
      >
        {children}
      </select>
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
});
