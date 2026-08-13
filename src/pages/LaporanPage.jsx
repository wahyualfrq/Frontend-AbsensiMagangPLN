import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';

export default function LaporanPage() {
  const [searchVal, setSearchVal] = useState('');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const sampleReports = [
    { id: 1, name: 'Wasilah Maulia', university: 'Universitas Multi Data Palembang', division: 'Perencanaan', hadirCount: 22, wfhCount: 4, izinCount: 1, status: 'Aktif' },
    { id: 2, name: 'Putri Fathonah', university: 'Universitas Sriwijaya', division: 'Humas', hadirCount: 20, wfhCount: 5, izinCount: 2, status: 'Aktif' },
    { id: 3, name: 'Wahyudi Alfurqon', university: 'Politeknik Negeri Sriwijaya', division: 'IT', hadirCount: 24, wfhCount: 3, izinCount: 0, status: 'Aktif' },
  ];

  const filteredReports = sampleReports.filter((r) => {
    const matchesSearch =
      !searchVal ||
      r.name.toLowerCase().includes(searchVal.toLowerCase()) ||
      r.university.toLowerCase().includes(searchVal.toLowerCase()) ||
      r.division.toLowerCase().includes(searchVal.toLowerCase());

    const matchesDiv = divisionFilter === 'all' || r.division === divisionFilter;
    return matchesSearch && matchesDiv;
  });

  return (
    <AppLayout searchVal={searchVal} setSearchVal={setSearchVal}>
      <div className="space-y-6 font-sans">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Laporan Peserta Magang</h1>
            <p className="text-xs text-slate-500 font-semibold mt-1">Rekapitulasi absensi dan aktivitas peserta magang PLN UID S2JB.</p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => alert('Unduh PDF Resmi PLN...')}
              className="px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs transition shadow-2xs flex items-center space-x-2 cursor-pointer"
            >
              <span>📄</span>
              <span>Export PDF</span>
            </button>

            <button
              onClick={() => alert('Unduh Excel Resmi PLN...')}
              className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition shadow-2xs flex items-center space-x-2 cursor-pointer"
            >
              <span>📊</span>
              <span>Export Excel</span>
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Tanggal Mulai</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Tanggal Selesai</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Divisi</label>
              <select
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800"
              >
                <option value="all">Semua Divisi</option>
                <option value="Perencanaan">Perencanaan</option>
                <option value="IT">IT</option>
                <option value="Humas">Humas</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800"
              >
                <option value="all">Semua Status</option>
                <option value="Aktif">Aktif</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
          </div>
        </div>

        {/* Report Table */}
        <div className="bg-[#CDD1D6] border border-slate-300/60 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-800 border-collapse">
              <thead>
                <tr className="text-xs font-extrabold text-slate-900 border-b border-slate-400/50 pb-2">
                  <th className="py-3.5 px-3">Peserta</th>
                  <th className="py-3.5 px-3">Universitas</th>
                  <th className="py-3.5 px-3">Divisi</th>
                  <th className="py-3.5 px-3 text-center">Hadir</th>
                  <th className="py-3.5 px-3 text-center">WFH</th>
                  <th className="py-3.5 px-3 text-center">Izin/Sakit</th>
                  <th className="py-3.5 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400/30 text-xs font-semibold">
                {filteredReports.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-300/40 transition-colors duration-150">
                    <td className="py-3.5 px-3 font-bold text-slate-900 whitespace-nowrap">{r.name}</td>
                    <td className="py-3.5 px-3 text-slate-800 font-semibold whitespace-nowrap">{r.university}</td>
                    <td className="py-3.5 px-3 text-slate-800 font-semibold whitespace-nowrap">{r.division}</td>
                    <td className="py-3.5 px-3 text-center font-bold text-emerald-700">{r.hadirCount}</td>
                    <td className="py-3.5 px-3 text-center font-bold text-blue-700">{r.wfhCount}</td>
                    <td className="py-3.5 px-3 text-center font-bold text-rose-700">{r.izinCount}</td>
                    <td className="py-3.5 px-3 text-right whitespace-nowrap">
                      <span className="inline-flex items-center px-3.5 py-1 text-xs font-extrabold rounded-full bg-[#E6F4EA] text-[#16A34A] border border-[#BBF7D0]">
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
