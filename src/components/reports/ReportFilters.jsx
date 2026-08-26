import React from 'react';

export default function ReportFilters({
  searchVal = '',
  setSearchVal,
  startDate = '',
  setStartDate,
  endDate = '',
  setEndDate,
  statusFilter = 'all',
  setStatusFilter,
  divisionFilter = 'all',
  setDivisionFilter,
  universityFilter = 'all',
  setUniversityFilter,
  divisionsOptions = ['Perencanaan', 'IT', 'Humas', 'Niaga', 'Distribusi'],
  universitiesOptions = ['Universitas Multi Data Palembang', 'Universitas Sriwijaya', 'Politeknik Negeri Sriwijaya'],
  onReset,
}) {
  const isFiltered = searchVal || startDate || endDate || statusFilter !== 'all' || divisionFilter !== 'all' || universityFilter !== 'all';

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs font-sans select-none space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 items-end">
        {/* A. Search Input with Search Icon */}
        <div className="space-y-1">
          <label className="block text-[11px] font-extrabold text-slate-700">Search Peserta</label>
          <div className="relative flex items-center">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal && setSearchVal(e.target.value)}
              placeholder="Cari nama peserta..."
              className="w-full py-2.5 pl-9 pr-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] focus:bg-white transition shadow-2xs"
            />
          </div>
        </div>

        {/* B. Tanggal Mulai */}
        <div className="space-y-1">
          <label className="block text-[11px] font-extrabold text-slate-700">Tanggal Mulai</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate && setStartDate(e.target.value)}
            className="w-full py-2.5 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] focus:bg-white transition cursor-pointer shadow-2xs"
          />
        </div>

        {/* C. Tanggal Selesai */}
        <div className="space-y-1">
          <label className="block text-[11px] font-extrabold text-slate-700">Tanggal Selesai</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate && setEndDate(e.target.value)}
            className="w-full py-2.5 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] focus:bg-white transition cursor-pointer shadow-2xs"
          />
        </div>

        {/* D. Filter Status */}
        <div className="space-y-1">
          <label className="block text-[11px] font-extrabold text-slate-700">Filter Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter && setStatusFilter(e.target.value)}
            className="w-full py-2.5 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] focus:bg-white transition cursor-pointer shadow-2xs"
          >
            <option value="all">Semua Status</option>
            <option value="Aktif">Aktif</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>

        {/* E. Filter Divisi */}
        <div className="space-y-1">
          <label className="block text-[11px] font-extrabold text-slate-700">Filter Divisi</label>
          <select
            value={divisionFilter}
            onChange={(e) => setDivisionFilter && setDivisionFilter(e.target.value)}
            className="w-full py-2.5 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] focus:bg-white transition cursor-pointer shadow-2xs"
          >
            <option value="all">Semua Divisi</option>
            {divisionsOptions.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* F. Filter Universitas & Reset Button */}
        <div className="flex items-center space-x-2">
          <div className="space-y-1 flex-1 min-w-0">
            <label className="block text-[11px] font-extrabold text-slate-700 truncate">Filter Universitas</label>
            <select
              value={universityFilter}
              onChange={(e) => setUniversityFilter && setUniversityFilter(e.target.value)}
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] focus:bg-white transition cursor-pointer shadow-2xs truncate"
            >
              <option value="all">Semua Universitas</option>
              {universitiesOptions.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onReset}
            disabled={!isFiltered}
            className="py-2.5 px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-extrabold transition shrink-0 cursor-pointer shadow-2xs disabled:opacity-40 disabled:cursor-not-allowed mt-auto"
          >
            Reset Filter
          </button>
        </div>
      </div>
    </div>
  );
}
