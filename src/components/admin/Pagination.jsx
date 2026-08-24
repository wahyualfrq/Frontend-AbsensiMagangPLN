import React from 'react';

export default function Pagination({ currentPage = 1, lastPage = 1, onPageChange }) {
  if (lastPage <= 1) return null;

  // Generate page numbers array for pagination UX
  const getPageNumbers = () => {
    const pages = [];
    if (lastPage <= 5) {
      for (let i = 1; i <= lastPage; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(lastPage - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }

      if (currentPage < lastPage - 2) pages.push('...');
      if (!pages.includes(lastPage)) pages.push(lastPage);
    }
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="flex items-center justify-end space-x-1.5 pt-3 select-none font-sans">
      {/* Previous Button (‹) */}
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="w-8 h-8 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
        aria-label="Halaman Sebelumnya"
      >
        ‹
      </button>

      {/* Page Numbers */}
      {pages.map((p, idx) =>
        p === '...' ? (
          <span key={`ellipsis-${idx}`} className="text-slate-400 font-bold px-1 text-xs">
            ...
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 rounded-lg text-xs font-bold transition flex items-center justify-center cursor-pointer ${
              currentPage === p
                ? 'bg-[#106386] text-white font-black shadow-2xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {p}
          </button>
        )
      )}

      {/* Next Button (›) */}
      <button
        type="button"
        disabled={currentPage >= lastPage}
        onClick={() => onPageChange(currentPage + 1)}
        className="w-8 h-8 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
        aria-label="Halaman Selanjutnya"
      >
        ›
      </button>
    </div>
  );
}
