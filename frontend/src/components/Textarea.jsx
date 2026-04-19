import React, { useRef, useEffect } from 'react';

const Textarea = ({
  value,
  onChange,
  placeholder,
  maxLength = 500,
  rows = 4,
  className = '',
  ...rest
}) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = 'auto';
      ref.current.style.height = ref.current.scrollHeight + 'px';
    }
  }, [value]);

  return (
    <div className="relative">
      <textarea
        ref={ref}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={rows}
        className={[
          'w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3.5',
          'text-sm text-slate-800 placeholder-slate-400',
          'transition-all duration-150',
          'focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent',
          'hover:border-slate-300',
          className,
        ].join(' ')}
        {...rest}
      />
      {maxLength && (
        <span className="absolute bottom-3 right-3 text-xs text-slate-400 pointer-events-none">
          {value.length}/{maxLength}
        </span>
      )}
    </div>
  );
};

export default Textarea;
