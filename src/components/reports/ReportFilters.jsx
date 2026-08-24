import React from 'react';

export default function ReportFilters({
  searchVal,
  setSearchVal,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  statusFilter,
  setStatusFilter,
  divisionFilter,
  setDivisionFilter,
  universityFilter,
  setUniversityFilter,
  divisionsOptions = [],
  universitiesOptions = [],
  onReset,
}) {
  const isFiltered = searchVal || startDate || endDate || statusFilter !== 'all' || divisionFilter !== 'all' || universityFilter !== 'all';

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs font-sans select-none space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 items-end">
        {/* A. Search Input */}
        <div className="space-y-1">
          <label className="block text-[11px] font-bold text-slate-600">Search</label>
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="Search ..."
            aria-label="Cari Nama, Universitas, Divisi, atau Mentor"
            className="w-full py-2 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition"
          />
        </div>

        {/* B. Periode Date Input 1 (Tanggal Mulai) */}
        <div className="space-y-1">
          <label className="block text-[11px] font-bold text-slate-600">Periode Mulai</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            aria-label="Tanggal Mulai Periode"
            className="w-full py-2 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition cursor-pointer"
          />
        </div>

        {/* B. Periode Date Input 2 (Tanggal Selesai) */}
        <div className="space-y-1">
          <label className="block text-[11px] font-bold text-slate-600">Periode Selesai</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            aria-label="Tanggal Selesai Periode"
            className="w-full py-2 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition cursor-pointer"
          />
        </div>

        {/* C. Status Dropdown */}
        <div className="space-y-1">
          <label className="block text-[11px] font-bold text-slate-600">Status</label>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter Status Laporan"
              className="w-full py-2 pl-3 pr-8 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition appearance-none cursor-pointer"
            >
              <option value="all">Semua status</option>
              <option value="active">Aktif</option>
              <option value="finished">Selesai</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-600">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* D. Divisi Dropdown */}
        <div className="space-y-1">
          <label className="block text-[11px] font-bold text-slate-600">Divisi</label>
          <div className="relative">
            <select
              value={divisionFilter}
              onChange={(e) => setDivisionFilter(e.target.value)}
              aria-label="Filter Divisi Laporan"
              className="w-full py-2 pl-3 pr-8 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition appearance-none cursor-pointer"
            >
              <option value="all">Semua divisi</option>
              {divisionsOptions.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-600">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* E. Universitas Dropdown & F. Reset Button */}
        <div className="flex items-center space-x-2">
          <div className="space-y-1 flex-1 min-w-0">
            <label className="block text-[11px] font-bold text-slate-600 truncate">Universitas</label>
            <div className="relative">
              <select
                value={universityFilter}
                onChange={(e) => setUniversityFilter(e.target.value)}
                aria-label="Filter Universitas Laporan"
                className="w-full py-2 pl-3 pr-8 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition appearance-none cursor-pointer truncate"
              >
                <option value="all">Semua universitas</option>
                {universitiesOptions.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-600">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {isFiltered && (
            <button
              type="button"
              onClick={onReset}
              className="py-2 px-3 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-extrabold transition shrink-0 cursor-pointer shadow-2xs mt-auto"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
