import React from 'react';

export default function ReportSummaryCards({ totalParticipants, activeParticipants, finishedParticipants, loading }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 font-sans">
      {/* Card 1: Total Peserta */}
      <div className="bg-[#EAEFF4] border border-slate-300/80 rounded-2xl p-5 shadow-2xs space-y-1">
        <span className="text-xs font-bold text-slate-500 block">Total Peserta</span>
        {loading ? (
          <div className="h-9 w-16 bg-slate-300 animate-pulse rounded-lg mt-1"></div>
        ) : (
          <span className="text-3xl sm:text-4xl font-black text-[#106386] block leading-none">{totalParticipants}</span>
        )}
      </div>

      {/* Card 2: Aktif */}
      <div className="bg-[#EAEFF4] border border-slate-300/80 rounded-2xl p-5 shadow-2xs space-y-1">
        <span className="text-xs font-bold text-slate-500 block">Aktif</span>
        {loading ? (
          <div className="h-9 w-16 bg-slate-300 animate-pulse rounded-lg mt-1"></div>
        ) : (
          <span className="text-3xl sm:text-4xl font-black text-[#106386] block leading-none">{activeParticipants}</span>
        )}
      </div>

      {/* Card 3: Selesai */}
      <div className="bg-[#EAEFF4] border border-slate-300/80 rounded-2xl p-5 shadow-2xs space-y-1">
        <span className="text-xs font-bold text-slate-500 block">Selesai</span>
        {loading ? (
          <div className="h-9 w-16 bg-slate-300 animate-pulse rounded-lg mt-1"></div>
        ) : (
          <span className="text-3xl sm:text-4xl font-black text-[#106386] block leading-none">{finishedParticipants}</span>
        )}
      </div>
    </div>
  );
}
