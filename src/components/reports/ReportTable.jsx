import React from 'react';

export default function ReportTable({ data = [], loading, error, onRetry }) {
  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4 font-sans select-none">
      {/* Table Card Title Header */}
      <div className="flex items-center space-x-2 text-slate-800 font-extrabold text-sm sm:text-base border-b border-slate-200 pb-3">
        <svg className="w-5 h-5 text-[#106386]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h2 className="tracking-tight text-slate-900">Tabel Rekap Peserta</h2>
      </div>

      {/* Error Alert State */}
      {error ? (
        <div role="alert" className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center space-y-3 my-4">
          <p className="text-xs font-bold text-rose-700">⚠️ {error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-extrabold transition cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-800 border-collapse">
            <thead>
              <tr className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider border-b border-slate-200 pb-3">
                <th className="py-3 px-3 w-40">NAMA</th>
                <th className="py-3 px-3 w-56">UNIVERSITAS</th>
                <th className="py-3 px-3 w-32">DIVISI</th>
                <th className="py-3 px-3 w-36">MENTOR</th>
                <th className="py-3 px-3 w-44">PERIODE</th>
                <th className="py-3 px-2 text-center w-16">HADIR</th>
                <th className="py-3 px-2 text-center w-16">IZIN</th>
                <th className="py-3 px-2 text-center w-16">SAKIT</th>
                <th className="py-3 px-2 text-center w-16">ALPA</th>
                <th className="py-3 px-3 text-center w-28">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold">
              {loading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <tr key={i}>
                    <td colSpan="10" className="py-3.5 px-3">
                      <div className="h-6 bg-slate-100 animate-pulse rounded-lg"></div>
                    </td>
                  </tr>
                ))
              ) : data.length > 0 ? (
                data.map((r) => {
                  const isFinished = r.status === 'finished';
                  return (
                    <tr key={r.id} className="hover:bg-slate-50 transition-colors duration-150">
                      <td className="py-3.5 px-3 font-extrabold text-slate-900 leading-snug break-words">
                        {r.name}
                      </td>
                      <td className="py-3.5 px-3 text-slate-700 font-semibold leading-normal break-words whitespace-normal">
                        {r.university}
                      </td>
                      <td className="py-3.5 px-3 text-slate-800 font-bold whitespace-nowrap">
                        {r.division}
                      </td>
                      <td className="py-3.5 px-3 text-slate-700 font-medium whitespace-nowrap">
                        {r.mentor_name || '-'}
                      </td>
                      <td className="py-3.5 px-3 text-slate-600 font-medium whitespace-nowrap">
                        {r.date_range}
                      </td>
                      <td className="py-3.5 px-2 text-center font-bold text-slate-800">
                        {r.hadir_count || 0}
                      </td>
                      <td className="py-3.5 px-2 text-center font-bold text-slate-800">
                        {r.izin_count || 0}
                      </td>
                      <td className="py-3.5 px-2 text-center font-bold text-slate-800">
                        {r.sakit_count || 0}
                      </td>
                      <td className={`py-3.5 px-2 text-center font-bold ${r.alpa_count > 0 ? 'text-[#D93025]' : 'text-slate-800'}`}>
                        {r.alpa_count || 0}
                      </td>
                      <td className="py-3.5 px-3 text-center whitespace-nowrap">
                        {isFinished ? (
                          <span className="inline-block px-3 py-0.5 text-[11px] font-extrabold rounded-full bg-[#E0E7FF] text-[#4338CA]">
                            Selesai
                          </span>
                        ) : (
                          <span className="inline-block px-3 py-0.5 text-[11px] font-extrabold rounded-full bg-[#E6F4EA] text-[#16A34A]">
                            Aktif
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="10" className="py-12 text-center text-slate-500 font-medium">
                    <div className="flex flex-col items-center justify-center space-y-1.5">
                      <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm font-bold text-slate-800">Data laporan tidak ditemukan</span>
                      <span className="text-xs text-slate-400">Coba ubah filter atau kata pencarian.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
