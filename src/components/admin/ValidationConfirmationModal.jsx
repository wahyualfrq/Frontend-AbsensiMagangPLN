import React from 'react';

export default function ValidationConfirmationModal({ isOpen, isSubmitting, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 font-sans select-none animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl p-7 max-w-md w-full shadow-2xl text-center space-y-6 border border-slate-100">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto font-black shadow-xs">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Validasi Pengajuan?</h2>
          <p className="text-xs text-slate-500 font-semibold leading-relaxed max-w-xs mx-auto">
            Pastikan data dan dokumen pengajuan sudah sesuai sebelum melakukan validasi.
          </p>
        </div>

        <div className="flex items-center justify-center space-x-3 pt-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-300 transition disabled:opacity-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
            className="px-6 py-2.5 rounded-full bg-[#22C55E] hover:bg-[#16a34a] text-white font-bold text-xs transition disabled:opacity-50 cursor-pointer shadow-md shadow-emerald-500/20"
          >
            {isSubmitting ? 'Memproses...' : 'Ya, Validasi'}
          </button>
        </div>
      </div>
    </div>
  );
}
