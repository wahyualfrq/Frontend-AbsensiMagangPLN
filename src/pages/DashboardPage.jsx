import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Pagination from '../components/admin/Pagination';
import { useDashboard } from '../hooks/useDashboard';

export default function DashboardPage() {
  const [searchVal, setSearchVal] = useState('');

  const {
    loading,
    error,
    summary,
    unabsentParticipants,
    activity,
    historyData,
    currentPage,
    lastPage,
    setCurrentPage,
    refetch,
  } = useDashboard(searchVal);

  return (
    <AppLayout searchVal={searchVal} setSearchVal={setSearchVal} notificationCount={2}>
      <div className="space-y-6 font-sans select-none">
        {/* Active Search Filter Notice */}
        {searchVal && (
          <div className="bg-slate-200/90 border border-slate-300 rounded-2xl px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800 shadow-2xs">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>
                Hasil pencarian untuk: "<span className="text-[#106386] font-extrabold">{searchVal}</span>"
              </span>
            </div>
            <button
              onClick={() => setSearchVal('')}
              className="text-rose-600 hover:underline text-[11px] font-extrabold flex items-center space-x-1 cursor-pointer"
            >
              <span>Hapus Filter</span>
              <span>✕</span>
            </button>
          </div>
        )}

        {/* Error State with Retry Button */}
        {error && (
          <div role="alert" className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between text-xs font-semibold text-rose-700">
            <div className="flex items-center space-x-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={refetch}
              className="px-4 py-1.5 bg-rose-600 text-white rounded-xl text-xs font-extrabold hover:bg-rose-700 transition cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* 1. DASHBOARD SUMMARY CARDS (4 CARDS GRID MATCHING WIREFRAME EXACTLY) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Card 1: Total Peserta */}
          <div className="bg-white rounded-2xl p-5 shadow-2xs border border-slate-200/80 flex items-center justify-between transition duration-200 hover:shadow-xs">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-500">Total Peserta</p>
              {loading ? (
                <div className="h-8 w-16 bg-slate-200 animate-pulse rounded-lg"></div>
              ) : (
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {summary.total_participants}
                </h3>
              )}
            </div>
            <div className="w-11 h-11 rounded-2xl bg-[#EBF8FF] text-[#106386] border border-[#BAE6FD]/60 flex items-center justify-center font-bold shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>

          {/* Card 2: Peserta Hadir */}
          <div className="bg-white rounded-2xl p-5 shadow-2xs border border-slate-200/80 flex items-center justify-between transition duration-200 hover:shadow-xs">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-500">Peserta Hadir</p>
              {loading ? (
                <div className="h-8 w-16 bg-slate-200 animate-pulse rounded-lg"></div>
              ) : (
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {summary.today_hadir}
                </h3>
              )}
            </div>
            <div className="w-11 h-11 rounded-2xl bg-[#EBF8FF] text-[#106386] border border-[#BAE6FD]/60 flex items-center justify-center font-bold shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>

          {/* Card 3: Peserta WFH */}
          <div className="bg-white rounded-2xl p-5 shadow-2xs border border-slate-200/80 flex items-center justify-between transition duration-200 hover:shadow-xs">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-500">Peserta WFH</p>
              {loading ? (
                <div className="h-8 w-16 bg-slate-200 animate-pulse rounded-lg"></div>
              ) : (
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {summary.today_wfh}
                </h3>
              )}
            </div>
            <div className="w-11 h-11 rounded-2xl bg-[#EBF8FF] text-[#106386] border border-[#BAE6FD]/60 flex items-center justify-center font-bold shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
          </div>

          {/* Card 4: Izin / Sakit */}
          <div className="bg-white rounded-2xl p-5 shadow-2xs border border-slate-200/80 flex items-center justify-between transition duration-200 hover:shadow-xs">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-500">Izin / Sakit</p>
              {loading ? (
                <div className="h-8 w-16 bg-slate-200 animate-pulse rounded-lg"></div>
              ) : (
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {summary.today_leave}
                </h3>
              )}
            </div>
            <div className="w-11 h-11 rounded-2xl bg-[#EBF8FF] text-[#106386] border border-[#BAE6FD]/60 flex items-center justify-center font-bold shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        {/* 2. MIDDLE MONITORING SECTION: 2 PANELS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Panel Left: Peserta yang belum Absen (Fixed overflow-x-hidden, vertical scroll only) */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center space-x-2 text-[#106386] font-extrabold text-sm px-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-slate-900">Peserta yang belum Absen</span>
            </div>

            {/* Scroll Container: overflow-y-auto max-h-64 overflow-x-hidden */}
            <div className="w-full max-h-64 overflow-y-auto overflow-x-hidden flex-1 flex flex-col justify-start">
              {loading ? (
                <div className="space-y-3 py-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-10 bg-slate-100 animate-pulse rounded-xl"></div>
                  ))}
                </div>
              ) : unabsentParticipants.length > 0 ? (
                <table className="w-full text-left text-xs font-semibold border-collapse table-fixed">
                  <thead>
                    <tr className="text-slate-500 border-b border-slate-200 pb-2">
                      <th className="py-2.5 px-2 font-bold w-5/12">Peserta</th>
                      <th className="py-2.5 px-2 font-bold w-4/12">Divisi</th>
                      <th className="py-2.5 px-2 text-right font-bold w-3/12">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {unabsentParticipants.map((unp) => (
                      <tr key={unp.id} className="hover:bg-slate-50 transition">
                        <td className="py-2.5 px-2 font-bold text-slate-900">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0 overflow-hidden">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <span className="truncate" title={unp.name}>
                              {unp.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-slate-600 font-semibold truncate" title={unp.division}>
                          {unp.division}
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <span className="inline-flex items-center px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold rounded-full bg-[#FEFCBF] text-[#744210] border border-[#F6E05E]/40 whitespace-nowrap">
                            Belum Absen
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="py-8 text-center text-slate-600 space-y-2 my-auto">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-slate-800">Semua peserta sudah melakukan absensi hari ini.</p>
                </div>
              )}
            </div>
          </div>

          {/* Panel Right: Aktivitas Absensi Hari Ini (Grid 2x2) */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-sm px-1">
              <svg className="w-4 h-4 text-[#106386]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <span>Aktivitas Absensi Hari Ini</span>
            </div>

            <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/60 grid grid-cols-2 gap-4">
              {/* Metric 1: Check in terawal */}
              <div className="flex items-start justify-between pr-2">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-slate-500">Check in terawal</p>
                  <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {activity.earliest_checkin.time}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-500 truncate max-w-[110px]">
                    {activity.earliest_checkin.name}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>

              {/* Metric 2: Check in terakhir */}
              <div className="flex items-start justify-between pl-3 border-l border-slate-200/60">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-slate-500">Check in terakhir</p>
                  <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {activity.latest_checkin.time}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-500 truncate max-w-[110px]">
                    {activity.latest_checkin.name}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {/* Metric 3: Rata - rata checkin */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 pr-2">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-500">Rata - rata checkin</p>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">{activity.avg_checkin_time}</h4>
                  </div>
                </div>
              </div>

              {/* Metric 4: Tingkat kehadiran */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 pl-3 border-l">
                <div>
                  <p className="text-[11px] font-bold text-slate-500">Tingkat kehadiran</p>
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">{activity.attendance_rate}</h4>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM SECTION: RIWAYAT ABSEN */}
        <div className="space-y-4 pt-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight text-left">
            Riwayat Absen
          </h2>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-5">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-800 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-extrabold text-slate-900 bg-white">
                    <th className="px-4 py-3.5 w-64">Peserta</th>
                    <th className="px-4 py-3.5 w-28">Jam</th>
                    <th className="px-4 py-3.5 w-40">Jenis Kehadiran</th>
                    <th className="px-4 py-3.5 w-44">Divisi</th>
                    <th className="px-4 py-3.5 text-right w-36">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-xs sm:text-sm">
                  {loading ? (
                    [1, 2, 3, 4].map((i) => (
                      <tr key={i}>
                        <td colSpan="5" className="px-4 py-3.5">
                          <div className="h-8 bg-slate-100 animate-pulse rounded-lg"></div>
                        </td>
                      </tr>
                    ))
                  ) : historyData.length > 0 ? (
                    historyData.map((att) => (
                      <tr key={att.id} className="hover:bg-slate-50 transition-colors duration-150">
                        <td className="px-4 py-3.5 font-bold text-slate-900 whitespace-nowrap">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0 overflow-hidden">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <span className="truncate max-w-[180px]">{att.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-slate-700 font-semibold whitespace-nowrap font-mono">{att.time}</td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          {att.type === 'Hadir' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-[#106386] rounded-full min-w-[75px]">
                              Hadir
                            </span>
                          )}
                          {att.type === 'WFH' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-[#1E3B70] rounded-full min-w-[75px]">
                              WFH
                            </span>
                          )}
                          {att.type === 'Pulang' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-[#00A2E9] rounded-full min-w-[75px]">
                              Pulang
                            </span>
                          )}
                          {att.type === 'Sakit' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-rose-500 rounded-full min-w-[75px]">
                              Sakit
                            </span>
                          )}
                          {att.type === 'Izin' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-slate-500 rounded-full min-w-[75px]">
                              Izin
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-slate-700 font-semibold whitespace-nowrap">{att.division}</td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          {att.is_late || att.status === 'Terlambat' ? (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-extrabold text-white bg-rose-600 rounded-full min-w-[100px]">
                              Terlambat
                            </span>
                          ) : att.status === 'Pending' ? (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-extrabold text-slate-900 bg-amber-400 rounded-full min-w-[100px]">
                              Pending
                            </span>
                          ) : att.status === 'Disetujui' ? (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-extrabold text-white bg-emerald-600 rounded-full min-w-[100px]">
                              Disetujui
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-extrabold text-white bg-emerald-600 rounded-full min-w-[100px]">
                              Tepat waktu
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-4 py-12 text-center text-slate-400 font-medium">
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 00-2 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                          <span className="text-xs sm:text-sm font-semibold text-slate-600">Belum ada data absensi hari ini.</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Reusable Functional Pagination Component */}
            <Pagination
              currentPage={currentPage}
              lastPage={lastPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
