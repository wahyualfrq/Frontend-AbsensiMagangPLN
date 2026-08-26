import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function MonitoringSidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (paths) => {
    return paths.some(
      (path) =>
        pathname === path ||
        (path !== '/monitoring' && pathname.startsWith(path))
    );
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200/80 h-screen sticky top-0 flex flex-col justify-between py-6 px-4 shrink-0 font-sans shadow-2xs select-none">
      <div className="space-y-6">
        {/* 1. Logo Header with Monitoring Badge */}
        <div className="px-2 pt-1 pb-4 flex items-center justify-between border-b border-slate-200/80">
          <div className="flex items-center space-x-2.5">
            <img src="/images/logopln.png" alt="Logo PLN" className="h-8 w-auto object-contain" />
            <span className="font-black text-xl tracking-tight text-[#00A2E9]">PLN</span>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold tracking-wide uppercase border border-amber-200 shadow-2xs">
            Monitoring
          </span>
        </div>

        {/* 2. Monitoring Read-Only Navigation Menu (EXCLUSIVELY 4 MENUS) */}
        <nav className="space-y-2">
          {/* 1. Dashboard */}
          <Link
            to="/monitoring/dashboard"
            className={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive(['/monitoring', '/monitoring/dashboard'])
                ? 'bg-[#106386] text-white shadow-md shadow-[#106386]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#106386]'
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive(['/monitoring', '/monitoring/dashboard'])
                  ? 'text-white'
                  : 'text-slate-800 group-hover:text-[#106386]'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
            <span>Dashboard</span>
          </Link>

          {/* 2. Konfirmasi Izin */}
          <Link
            to="/monitoring/konfirmasi-izin"
            className={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive(['/monitoring/konfirmasi-izin', '/monitoring/leave-approvals'])
                ? 'bg-[#106386] text-white shadow-md shadow-[#106386]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#106386]'
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive(['/monitoring/konfirmasi-izin', '/monitoring/leave-approvals'])
                  ? 'text-white'
                  : 'text-slate-800 group-hover:text-[#106386]'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Konfirmasi Izin</span>
          </Link>

          {/* 3. Data Peserta Magang */}
          <Link
            to="/monitoring/peserta"
            className={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive(['/monitoring/peserta', '/monitoring/participants'])
                ? 'bg-[#00A2E9] text-white shadow-md shadow-[#00A2E9]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#00A2E9]'
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive(['/monitoring/peserta', '/monitoring/participants'])
                  ? 'text-white'
                  : 'text-slate-800 group-hover:text-[#00A2E9]'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <span>Data Peserta Magang</span>
          </Link>

          {/* 4. Laporan */}
          <Link
            to="/monitoring/laporan"
            className={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive(['/monitoring/laporan', '/monitoring/reports'])
                ? 'bg-[#00A2E9] text-white shadow-md shadow-[#00A2E9]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#00A2E9]'
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive(['/monitoring/laporan', '/monitoring/reports'])
                  ? 'text-white'
                  : 'text-slate-800 group-hover:text-[#00A2E9]'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>Laporan</span>
          </Link>
        </nav>
      </div>

      {/* Read-Only Notice Tag at Sidebar Bottom */}
      <div className="mt-auto pt-4 border-t border-slate-100 px-2">
        <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200/80 text-[11px] font-semibold text-amber-900 flex items-start space-x-2">
          <span className="text-base shrink-0">🔒</span>
          <div>
            <p className="font-extrabold text-amber-900">Mode Read-Only</p>
            <p className="text-[10px] text-amber-700 leading-snug">Hanya dapat melihat data & mengunduh laporan.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
