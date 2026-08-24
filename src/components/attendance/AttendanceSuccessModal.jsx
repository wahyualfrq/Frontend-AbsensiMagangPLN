import React from 'react';

export default function AttendanceSuccessModal({
  isOpen,
  onClose,
  onHome,
  attendanceData,
}) {
  if (!isOpen || !attendanceData) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal_title_success"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 select-none animate-in fade-in duration-200"
    >
      <div className="w-full max-w-sm bg-white rounded-3xl p-6 sm:p-7 shadow-2xl relative space-y-5 text-center animate-in zoom-in-95 duration-200 border border-slate-100">
        {/* Top Right Close Button (×) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl font-bold p-1 cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Circle Check Icon (Matches Wireframe 4) */}
        <div className="w-14 h-14 rounded-full border-2 border-slate-900 flex items-center justify-center mx-auto text-slate-900 shadow-2xs">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Modal Title */}
        <h2 id="modal_title_success" className="text-xl font-extrabold text-slate-900 tracking-tight">
          Absensi Berhasil
        </h2>

        {/* Attendance Details Card Container (Matches Wireframe 4) */}
        <div className="bg-slate-100/90 rounded-2xl p-4 text-xs font-semibold text-slate-700 space-y-2.5 text-left border border-slate-200/60">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
            <span className="font-extrabold text-slate-900">{attendanceData.date}</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                attendanceData.timeStatus === 'Tepat waktu'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {attendanceData.timeStatus}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500">↪ Jam masuk</span>
            <span className="font-bold text-slate-900">{attendanceData.checkIn}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500">↪ Jam keluar</span>
            <span className="font-bold text-slate-900">{attendanceData.checkOut}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500">◉ Status kehadiran</span>
            <span className="font-extrabold text-[#106386]">{attendanceData.attendanceStatus}</span>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
            <span className="text-slate-500">▣ Nomor kartu</span>
            <span className="font-black text-slate-900">{attendanceData.guestCardNumber}</span>
          </div>
        </div>

        {/* Main Action Button: [ 🏠 Beranda ] */}
        <div className="pt-1">
          <button
            type="button"
            onClick={onHome}
            className="w-full py-3.5 px-5 bg-[#106386] hover:bg-[#0C4E6B] active:scale-[0.99] text-white font-extrabold rounded-2xl text-sm shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>🏠</span>
            <span>Beranda</span>
          </button>
        </div>
      </div>
    </div>
  );
}
