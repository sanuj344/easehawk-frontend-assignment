import React from 'react';

const Card = ({ children, className = '', hoverable = false, highlighted = false, ...rest }) => (
  <div
    className={[
      'bg-white rounded-xl border border-slate-200 p-5',
      hoverable ? 'card-hover cursor-pointer' : '',
      highlighted ? 'ring-2 ring-violet-500 border-violet-300 shadow-lg shadow-violet-100' : 'shadow-sm',
      className,
    ].join(' ')}
    {...rest}
  >
    {children}
  </div>
);

export default Card;
