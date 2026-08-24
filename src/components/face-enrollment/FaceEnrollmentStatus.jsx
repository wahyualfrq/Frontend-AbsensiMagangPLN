import React from 'react';

export default function FaceEnrollmentStatus({ status }) {
  if (status !== 'saving') return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menyimpan data wajah"
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-3xl py-6 px-8 shadow-2xl flex items-center space-x-3.5 border border-slate-100 text-[#106386] transform animate-in zoom-in-95 duration-200 select-none">
        {/* Loading Rays / Spinner (Matches Wireframe 4) */}
        <svg
          className="animate-spin w-7 h-7 text-[#106386] shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3.5"
          ></circle>
          <path
            className="opacity-90"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight" aria-live="assertive">
          Menyimpan data wajah
        </span>
      </div>
    </div>
  );
}
