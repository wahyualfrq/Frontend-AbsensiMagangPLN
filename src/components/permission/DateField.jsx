import React, { useRef } from 'react';

export default function DateField({
  id,
  label,
  value,
  min,
  onChange,
  error,
}) {
  const inputRef = useRef(null);

  const handleClick = () => {
    if (inputRef.current) {
      if (typeof inputRef.current.showPicker === 'function') {
        try {
          inputRef.current.showPicker();
        } catch (e) {
          inputRef.current.focus();
        }
      } else {
        inputRef.current.focus();
      }
    }
  };

  return (
    <div className="space-y-1.5 text-left">
      <label htmlFor={id} className="block text-xs sm:text-sm font-extrabold text-slate-800">
        {label} *
      </label>
      <div
        onClick={handleClick}
        className={`relative flex items-center bg-slate-100/90 border rounded-2xl transition-all cursor-pointer ${
          error ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 hover:border-slate-300'
        }`}
      >
        <input
          id={id}
          ref={inputRef}
          type="date"
          min={min}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full py-3.5 pl-4 pr-10 bg-transparent text-xs sm:text-sm font-bold text-slate-800 focus:outline-none cursor-pointer"
        />
        {/* Clickable Calendar Icon */}
        <div className="absolute right-3.5 pointer-events-none text-slate-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </div>
      </div>
      {error && <p className="text-[11px] font-semibold text-rose-600 pl-1">{error}</p>}
    </div>
  );
}
