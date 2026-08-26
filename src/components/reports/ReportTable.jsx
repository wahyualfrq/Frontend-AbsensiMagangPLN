import React from 'react';

export default function ReportTable({ data = [], loading = false, error = null, onRetry }) {
  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4 font-sans select-none">
      {/* Table Card Title Header */}
      <div className="flex items-center space-x-2 text-slate-800 font-extrabold text-sm sm:text-base border-b border-slate-200 pb-3">
        <span className="text-xl">📄</span>
        <h2 className="tracking-tight text-slate-900 font-black">Rekap Data Peserta Magang</h2>
      </div>

      {/* Error Alert State */}
      {error ? (
        <div role="alert" className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center space-y-3 my-4">
          <p className="text-xs font-bold text-rose-700">⚠️ {error}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-extrabold transition cursor-pointer"
            >
              Coba Lagi
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop & Tablet View Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-800 border-collapse">
              <thead>
                <tr className="text-[11px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-3">
                  <th className="py-3 px-2 text-center w-10">No</th>
                  <th className="py-3 px-3">Nama Peserta</th>
                  <th className="py-3 px-3">Universitas</th>
                  <th className="py-3 px-3">Divisi</th>
                  <th className="py-3 px-3">Mentor</th>
                  <th className="py-3 px-3">Periode Magang</th>
                  <th className="py-3 px-2 text-center">Hadir</th>
                  <th className="py-3 px-2 text-center">Izin</th>
                  <th className="py-3 px-2 text-center">Sakit</th>
                  <th className="py-3 px-2 text-center">Alpa</th>
                  <th className="py-3 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold">
                {loading ? (
                  [1, 2, 3, 4, 5].map((i) => (
                    <tr key={i}>
                      <td colSpan="11" className="py-3.5 px-3">
                        <div className="h-6 bg-slate-100 animate-pulse rounded-lg"></div>
                      </td>
                    </tr>
                  ))
                ) : data.length > 0 ? (
                  data.map((r, index) => {
                    const isFinished = r.status === 'Selesai' || r.status === 'finished';
                    return (
                      <tr key={r.id || index} className="hover:bg-slate-50 transition-colors duration-150">
                        <td className="py-3.5 px-2 text-center font-extrabold text-slate-400">
                          {index + 1}
                        </td>
                        <td className="py-3.5 px-3 font-extrabold text-slate-900 leading-snug">
                          {r.nama || r.name}
                        </td>
                        <td className="py-3.5 px-3 text-slate-700 font-semibold leading-normal whitespace-normal break-words max-w-[220px]">
                          {r.universitas || r.university}
                        </td>
                        <td className="py-3.5 px-3 text-slate-800 font-bold whitespace-nowrap">
                          {r.divisi || r.division}
                        </td>
                        <td className="py-3.5 px-3 text-slate-700 font-medium whitespace-nowrap">
                          {r.mentor || r.mentor_name || '-'}
                        </td>
                        <td className="py-3.5 px-3 text-slate-600 font-medium whitespace-nowrap">
                          {r.periode || r.date_range}
                        </td>
                        <td className="py-3.5 px-2 text-center font-black text-slate-900">
                          {r.hadir ?? r.hadir_count ?? 0}
                        </td>
                        <td className="py-3.5 px-2 text-center font-black text-purple-700">
                          {r.izin ?? r.izin_count ?? 0}
                        </td>
                        <td className="py-3.5 px-2 text-center font-black text-amber-700">
                          {r.sakit ?? r.sakit_count ?? 0}
                        </td>
                        <td className={`py-3.5 px-2 text-center font-black ${(r.alpa ?? r.alpa_count) > 0 ? 'text-rose-600' : 'text-slate-900'}`}>
                          {r.alpa ?? r.alpa_count ?? 0}
                        </td>
                        <td className="py-3.5 px-3 text-center whitespace-nowrap">
                          {isFinished ? (
                            <span className="inline-block px-3 py-0.5 text-[11px] font-extrabold rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">
                              Selesai
                            </span>
                          ) : (
                            <span className="inline-block px-3 py-0.5 text-[11px] font-extrabold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                              Aktif
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="11" className="py-12 text-center text-slate-500 font-medium">
                      <div className="flex flex-col items-center justify-center space-y-1.5">
                        <span className="text-3xl block">📋</span>
                        <span className="text-sm font-bold text-slate-800">Data laporan tidak ditemukan</span>
                        <span className="text-xs text-slate-400">Coba ubah kata kunci pencarian atau filter.</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="block md:hidden space-y-3">
            {data.length === 0 ? (
              <div className="py-8 text-center text-xs font-bold text-slate-400">
                Data laporan tidak ditemukan.
              </div>
            ) : (
              data.map((r, index) => {
                const isFinished = r.status === 'Selesai' || r.status === 'finished';
                return (
                  <div key={r.id || index} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs font-semibold text-slate-700">
                    <div className="flex justify-between items-start border-b border-slate-200/80 pb-2">
                      <div>
                        <p className="font-extrabold text-slate-900 text-sm">{r.nama || r.name}</p>
                        <p className="text-[11px] text-slate-500">{r.universitas || r.university}</p>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${isFinished ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'}`}>
                        {isFinished ? 'Selesai' : 'Aktif'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div><span className="text-slate-400 font-bold">Divisi:</span> {r.divisi || r.division}</div>
                      <div><span className="text-slate-400 font-bold">Mentor:</span> {r.mentor || r.mentor_name || '-'}</div>
                    </div>
                    <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200 text-center font-bold">
                      <div><span className="text-slate-400 text-[10px] block">Hadir</span> <span className="text-slate-900">{r.hadir ?? r.hadir_count ?? 0}</span></div>
                      <div><span className="text-slate-400 text-[10px] block">Izin</span> <span className="text-purple-700">{r.izin ?? r.izin_count ?? 0}</span></div>
                      <div><span className="text-slate-400 text-[10px] block">Sakit</span> <span className="text-amber-700">{r.sakit ?? r.sakit_count ?? 0}</span></div>
                      <div><span className="text-slate-400 text-[10px] block">Alpa</span> <span className="text-rose-600">{r.alpa ?? r.alpa_count ?? 0}</span></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
}
