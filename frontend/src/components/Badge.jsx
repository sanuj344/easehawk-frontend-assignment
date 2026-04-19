import React from 'react';

const Badge = ({ children, variant = 'violet', className = '' }) => {
  const variants = {
    violet: 'bg-violet-100 text-violet-700 border border-violet-200',
    green:  'bg-emerald-100 text-emerald-700 border border-emerald-200',
    amber:  'bg-amber-100 text-amber-700 border border-amber-200',
    slate:  'bg-slate-100 text-slate-600 border border-slate-200',
    rose:   'bg-rose-100 text-rose-700 border border-rose-200',
  };

  return (
    <span
      className={[
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold',
        variants[variant] || variants.violet,
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
};

export default Badge;
