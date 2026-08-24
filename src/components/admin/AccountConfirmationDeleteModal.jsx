import React from 'react';

export default function AccountConfirmationDeleteModal({
  isOpen,
  item,
  isDeleting,
  onClose,
  onConfirm,
}) {
  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 font-sans select-none animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center space-y-6 border border-slate-100">
        <div className="space-y-2.5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#106386] tracking-tight">
            Hapus Data Konfirmasi Pengajuan Akun ?
          </h2>
          <p className="text-xs text-slate-500 font-semibold leading-relaxed max-w-xs mx-auto">
            Data <span className="font-bold text-slate-900">{item.name}</span> akan dihapus permanen dari Data Pengajuan Akun
          </p>
        </div>

        <div className="flex items-center justify-center space-x-4 pt-2">
          {/* Cancel Button */}
          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            className="px-7 py-2.5 rounded-full bg-[#FED7D7] text-[#742A2A] font-bold text-xs hover:bg-[#FEB2B2] transition disabled:opacity-50 cursor-pointer shadow-2xs"
          >
            Batal
          </button>

          {/* Confirm Delete Button */}
          <button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="px-7 py-2.5 rounded-full bg-[#C6F6D5] text-[#22543D] font-bold text-xs hover:bg-[#9AE6B4] transition disabled:opacity-50 cursor-pointer shadow-2xs"
          >
            {isDeleting ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}
