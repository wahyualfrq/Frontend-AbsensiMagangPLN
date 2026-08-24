import React, { useState } from 'react';

export default function RejectionConfirmationModal({ isOpen, isSubmitting, onClose, onConfirm }) {
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reason.trim()) return;
    onConfirm(reason.trim());
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 font-sans select-none animate-in fade-in duration-150">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-7 max-w-md w-full shadow-2xl space-y-5 border border-slate-100">
        <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto font-black shadow-xs">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        <div className="text-center space-y-1.5">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Tolak Pengajuan?</h2>
          <p className="text-xs text-slate-500 font-semibold leading-relaxed">
            Pengajuan ini akan ditolak dan peserta dapat melihat status penolakannya.
          </p>
        </div>

        <div className="space-y-2 text-left">
          <label className="block text-xs font-bold text-slate-800">
            Alasan penolakan <span className="text-rose-500">*</span>
          </label>
          <textarea
            required
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Masukkan alasan penolakan..."
            className="w-full p-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition"
          ></textarea>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              setReason('');
              onClose();
            }}
            className="px-6 py-2.5 rounded-full bg-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-300 transition disabled:opacity-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !reason.trim()}
            className="px-6 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-md shadow-rose-600/20"
          >
            {isSubmitting ? 'Memproses...' : 'Tolak Pengajuan'}
          </button>
        </div>
      </form>
    </div>
  );
}
