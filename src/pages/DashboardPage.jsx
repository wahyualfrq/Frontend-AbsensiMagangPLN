import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';

export default function DashboardPage() {
  const [searchVal, setSearchVal] = useState('');

  // Sample data strictly matching the Dashboard Blade
  const summaryData = {
    total_participants: 10,
    today_hadir: 6,
    today_wfh: 2,
    today_leave: 1,
    earliest_checkin: { time: '07.15', name: 'Wasilah Maulia' },
    latest_checkin: { time: '08.45', name: 'Putri Fathonah' },
    avg_checkin_time: '07.42',
    attendance_rate: '80%',
  };

  const unabsentParticipants = [
    { id: 1, name: 'Fizi Ramadhan', division: 'Distribusi', photo: null },
    { id: 2, name: 'Upin Sarifuddin', division: 'Humas', photo: null },
  ];

  const recentAttendances = [
    {
      id: 1,
      name: 'Wasilah Maulia',
      time: '07.15',
      type: 'Hadir',
      division: 'Perencanaan',
      status: 'Tepat waktu',
      is_late: false,
      photo: null,
    },
    {
      id: 2,
      name: 'Wahyudi Alfurqon',
      time: '07.30',
      type: 'WFH',
      division: 'IT',
      status: 'Tepat waktu',
      is_late: false,
      photo: null,
    },
    {
      id: 3,
      name: 'Putri Fathonah',
      time: '08.45',
      type: 'Hadir',
      division: 'Humas',
      status: 'Terlambat',
      is_late: true,
      photo: null,
    },
    {
      id: 4,
      name: 'Ahmad Subagja',
      time: '07.20',
      type: 'Pulang',
      division: 'Keuangan',
      status: 'Tepat waktu',
      is_late: false,
      photo: null,
    },
    {
      id: 5,
      name: 'Siti Rahma',
      time: '07.50',
      type: 'Sakit',
      division: 'K3',
      status: 'Disetujui',
      is_late: false,
      photo: null,
    },
  ];

  // Search Filter logic
  const filteredAttendances = recentAttendances.filter((att) => {
    if (!searchVal) return true;
    const term = searchVal.toLowerCase();
    return (
      att.name.toLowerCase().includes(term) ||
      att.division.toLowerCase().includes(term) ||
      att.type.toLowerCase().includes(term)
    );
  });

  return (
    <AppLayout searchVal={searchVal} setSearchVal={setSearchVal} notificationCount={2}>
      <div className="space-y-6 font-sans">
        {/* Active Filter Notice */}
        {searchVal && (
          <div className="bg-slate-200/90 border border-slate-300 rounded-2xl px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800 shadow-2xs">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>
                Hasil pencarian untuk: "<span className="text-pln-blue font-extrabold">{searchVal}</span>"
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

        {/* 1. SUMMARY STATISTIC CARDS (4 CARDS GRID MATCHING WIREFRAME EXACTLY) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Card 1: Total Peserta */}
          <div className="bg-[#CDD1D6] rounded-2xl p-5 flex items-center justify-between shadow-2xs border border-slate-300/40 hover:shadow-xs transition duration-200">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-600">Total Peserta</p>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {summaryData.total_participants}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#B0B5BB] text-slate-800 flex items-center justify-center font-bold shrink-0 shadow-2xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>

          {/* Card 2: Peserta Hadir */}
          <div className="bg-[#CDD1D6] rounded-2xl p-5 flex items-center justify-between shadow-2xs border border-slate-300/40 hover:shadow-xs transition duration-200">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-600">Peserta Hadir</p>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {summaryData.today_hadir}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#B0B5BB] text-slate-800 flex items-center justify-center font-bold shrink-0 shadow-2xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>

          {/* Card 3: Peserta WFH */}
          <div className="bg-[#CDD1D6] rounded-2xl p-5 flex items-center justify-between shadow-2xs border border-slate-300/40 hover:shadow-xs transition duration-200">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-600">Peserta WFH</p>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {summaryData.today_wfh}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#B0B5BB] text-slate-800 flex items-center justify-center font-bold shrink-0 shadow-2xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
          </div>

          {/* Card 4: Izin / Sakit */}
          <div className="bg-[#CDD1D6] rounded-2xl p-5 flex items-center justify-between shadow-2xs border border-slate-300/40 hover:shadow-xs transition duration-200">
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-600">Izin / Sakit</p>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {summaryData.today_leave}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#B0B5BB] text-slate-800 flex items-center justify-center font-bold shrink-0 shadow-2xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        {/* 2. MIDDLE MONITORING SECTION: 2 PANELS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Panel Left: Peserta yang belum Absen */}
          <div className="bg-[#CDD1D6] border border-slate-300/60 rounded-3xl p-5 space-y-4 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center space-x-2 text-[#744210] font-extrabold text-sm px-1">
              <span>🕒</span>
              <span className="text-slate-800">Peserta yang belum Absen</span>
            </div>

            <div className="bg-transparent overflow-x-auto max-h-64 overflow-y-auto flex-1 flex flex-col justify-start">
              {unabsentParticipants.length > 0 ? (
                <table className="w-full text-left text-xs font-semibold border-collapse">
                  <thead>
                    <tr className="text-slate-700 border-b border-slate-400/50 pb-2">
                      <th className="py-2.5 px-2">Peserta</th>
                      <th className="py-2.5 px-2">Divisi</th>
                      <th className="py-2.5 px-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-400/30">
                    {unabsentParticipants.map((unp) => (
                      <tr key={unp.id} className="hover:bg-slate-300/40 transition">
                        <td className="py-2.5 px-2 flex items-center space-x-2.5 font-bold text-slate-900">
                          <div className="w-7 h-7 rounded-full bg-slate-300 border border-slate-400 flex items-center justify-center text-slate-700 shrink-0 overflow-hidden">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <span className="truncate max-w-[140px]">{unp.name}</span>
                        </td>
                        <td className="py-2.5 px-2 text-slate-700 font-semibold">{unp.division}</td>
                        <td className="py-2.5 px-2 text-right">
                          <span className="inline-flex items-center px-3 py-0.5 text-[11px] font-bold rounded-full bg-[#FEFCBF] text-[#744210]">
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

          {/* Panel Right: Aktivitas Absensi Hari Ini */}
          <div className="bg-[#CDD1D6] border border-slate-300/60 rounded-3xl p-5 space-y-4 shadow-2xs">
            <div className="flex items-center space-x-2 text-slate-800 font-extrabold text-sm px-1">
              <span className="text-emerald-700">📈</span>
              <span>Aktivitas Absensi Hari Ini</span>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-xs border border-slate-200/80 grid grid-cols-2 gap-5">
              {/* Metric 1: Check in terawal */}
              <div className="flex items-start justify-between pr-2">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-slate-500">Check in terawal</p>
                  <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {summaryData.earliest_checkin.time}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-500 truncate max-w-[110px]">
                    {summaryData.earliest_checkin.name}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>

              {/* Metric 2: Check in terakhir */}
              <div className="flex items-start justify-between pl-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-slate-500">Check in terakhir</p>
                  <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {summaryData.latest_checkin.time}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-500 truncate max-w-[110px]">
                    {summaryData.latest_checkin.name}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {/* Metric 3: Rata - rata checkin */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 pr-2">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-500">Rata - rata checkin</p>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">{summaryData.avg_checkin_time}</h4>
                  </div>
                </div>
              </div>

              {/* Metric 4: Tingkat kehadiran */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 pl-4">
                <div>
                  <p className="text-[11px] font-bold text-slate-500">Tingkat kehadiran</p>
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">{summaryData.attendance_rate}</h4>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM SECTION: RIWAYAT ABSEN HARI INI */}
        <div className="space-y-4 pt-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Riwayat Absen</h2>

          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-800 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/80 text-xs font-extrabold text-slate-900 bg-white">
                    <th className="px-4 py-3.5 w-64">Peserta</th>
                    <th className="px-4 py-3.5 w-28">Jam</th>
                    <th className="px-4 py-3.5 w-40">Jenis Kehadiran</th>
                    <th className="px-4 py-3.5 w-44">Divisi</th>
                    <th className="px-4 py-3.5 text-right w-36">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-xs sm:text-sm">
                  {filteredAttendances.length > 0 ? (
                    filteredAttendances.map((att) => (
                      <tr key={att.id} className="hover:bg-slate-50/80 transition-colors duration-150">
                        <td className="px-4 py-3.5 font-bold text-slate-900 whitespace-nowrap">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 shrink-0 overflow-hidden">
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
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-[#1E3B70] rounded-full min-w-[75px]">
                              Hadir
                            </span>
                          )}
                          {att.type === 'WFH' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-[#2B4C7E] rounded-full min-w-[75px]">
                              WFH
                            </span>
                          )}
                          {att.type === 'Pulang' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-[#00A2E9] rounded-full min-w-[75px]">
                              Pulang
                            </span>
                          )}
                          {att.type === 'Sakit' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-[#F43F5E] rounded-full min-w-[75px]">
                              Sakit
                            </span>
                          )}
                          {att.type === 'Izin' && (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-bold text-white bg-[#94A3B8] rounded-full min-w-[75px]">
                              Izin
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-slate-700 font-semibold whitespace-nowrap">{att.division}</td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          {att.is_late ? (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-extrabold text-white bg-[#E53E3E] rounded-full min-w-[100px]">
                              Terlambat
                            </span>
                          ) : att.status === 'Disetujui' ? (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-extrabold text-white bg-[#38A169] rounded-full min-w-[100px]">
                              Disetujui
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-extrabold text-white bg-[#38A169] rounded-full min-w-[100px]">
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

            {/* Real Pagination */}
            <div className="flex items-center justify-end space-x-2 pt-2 pb-1 font-sans">
              <span className="w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center bg-slate-100 text-slate-400 cursor-not-allowed opacity-60">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </span>
              <span className="w-9 h-9 rounded-xl text-xs flex items-center justify-center bg-slate-300 text-slate-900 font-extrabold shadow-2xs">
                1
              </span>
              <span className="w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center bg-slate-100 text-slate-400 cursor-not-allowed opacity-60">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
