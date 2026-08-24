import React from 'react';

export default function PermissionSuccessModal({ isOpen, onClose, onHome }) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal_permission_title"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 select-none animate-in fade-in duration-200"
    >
      <div className="w-full max-w-sm bg-white rounded-3xl p-6 sm:p-7 shadow-2xl relative space-y-6 text-center border border-slate-100 animate-in zoom-in-95 duration-200">
        {/* Top Right Close Button (×) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl font-bold p-1 cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Circle Check Icon (Matches Wireframe 2) */}
        <div className="w-14 h-14 rounded-full border-2 border-slate-900 flex items-center justify-center mx-auto text-slate-900 shadow-2xs">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Modal Title */}
        <h2 id="modal_permission_title" className="text-xl font-extrabold text-slate-900 tracking-tight px-2">
          Pengajuan Berhasil Dikirim
        </h2>

        {/* Main Action Button: [ 🏠 Kembali ke Beranda ] */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onHome}
            className="w-full py-3.5 px-5 bg-[#106386] hover:bg-[#0C4E6B] active:scale-[0.99] text-white font-extrabold rounded-2xl text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>🏠</span>
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    </div>
  );
}
