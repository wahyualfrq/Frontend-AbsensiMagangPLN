import React from 'react';

export default function ReportSummaryCards({ totalParticipants = 50, activeParticipants = 45, finishedParticipants = 5, loading = false }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 font-sans">
      {/* Card 1: Total Peserta */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex items-center justify-between">
        <div>
          <span className="text-xs font-extrabold text-slate-500 block">Total Peserta</span>
          {loading ? (
            <div className="h-9 w-16 bg-slate-200 animate-pulse rounded-lg mt-1"></div>
          ) : (
            <span className="text-3xl sm:text-4xl font-black text-slate-900 block leading-none mt-1">{totalParticipants}</span>
          )}
          <span className="text-[10px] font-semibold text-slate-400 mt-1 block">Jumlah seluruh peserta magang</span>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-[#EBF8FF] text-[#00A2E9] flex items-center justify-center text-2xl shrink-0">
          👥
        </div>
      </div>

      {/* Card 2: Peserta Aktif */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex items-center justify-between">
        <div>
          <span className="text-xs font-extrabold text-slate-500 block">Peserta Aktif</span>
          {loading ? (
            <div className="h-9 w-16 bg-slate-200 animate-pulse rounded-lg mt-1"></div>
          ) : (
            <span className="text-3xl sm:text-4xl font-black text-emerald-600 block leading-none mt-1">{activeParticipants}</span>
          )}
          <span className="text-[10px] font-semibold text-slate-400 mt-1 block">Sedang menjalankan periode magang</span>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl shrink-0">
          🟢
        </div>
      </div>

      {/* Card 3: Peserta Selesai */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex items-center justify-between">
        <div>
          <span className="text-xs font-extrabold text-slate-500 block">Peserta Selesai</span>
          {loading ? (
            <div className="h-9 w-16 bg-slate-200 animate-pulse rounded-lg mt-1"></div>
          ) : (
            <span className="text-3xl sm:text-4xl font-black text-blue-600 block leading-none mt-1">{finishedParticipants}</span>
          )}
          <span className="text-[10px] font-semibold text-slate-400 mt-1 block">Telah menyelesaikan magang</span>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl shrink-0">
          ✅
        </div>
      </div>
    </div>
  );
}
