import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (path) => {
    if (path === '/dashboard' && (pathname === '/dashboard' || pathname === '/')) return true;
    if (path !== '/dashboard' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <aside class="w-64 bg-white border-r border-slate-200/80 h-screen sticky top-0 flex flex-col justify-start py-6 px-4 shrink-0 font-sans shadow-2xs select-none">
      <div class="space-y-6">
        {/* 1. Logo Header dengan Divider Tipis */}
        <div class="px-2 pt-1 pb-4 flex items-center space-x-3 border-b border-slate-200/80">
          <img src="/images/logopln.png" alt="Logo PLN" class="h-9 w-auto object-contain" />
          <span class="font-black text-2xl tracking-tight text-[#00A2E9]">PLN</span>
        </div>

        {/* 2. Menu Navigasi Utama */}
        <nav className="space-y-2">
          {/* 1. Dashboard */}
          <Link
            to="/dashboard"
            className={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive('/dashboard')
                ? 'bg-[#106386] text-white shadow-md shadow-[#106386]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#106386]'
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive('/dashboard') ? 'text-white' : 'text-slate-800 group-hover:text-[#106386]'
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

          {/* 2. Konfirmasi Akun */}
          <Link
            to="/verifications"
            className={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive('/verifications')
                ? 'bg-[#106386] text-white shadow-md shadow-[#106386]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#106386]'
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive('/verifications') ? 'text-white' : 'text-slate-800 group-hover:text-[#106386]'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span>Konfirmasi Akun</span>
          </Link>

          {/* 3. Konfirmasi Izin */}
          <Link
            to="/leave-approvals"
            className={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive('/leave-approvals')
                ? 'bg-[#106386] text-white shadow-md shadow-[#106386]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#106386]'
            }`}
          >
            <svg
              className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive('/leave-approvals') ? 'text-white' : 'text-slate-800 group-hover:text-[#106386]'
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

          {/* 4. Data Peserta Magang */}
          <Link
            to="/participants"
            class={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive('/participants')
                ? 'bg-[#00A2E9] text-white shadow-md shadow-[#00A2E9]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#00A2E9]'
            }`}
          >
            <svg
              class={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive('/participants') ? 'text-white' : 'text-slate-800 group-hover:text-[#00A2E9]'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <span>Data Peserta Magang</span>
          </Link>

          {/* 5. Laporan */}
          <Link
            to="/reports"
            class={`flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 group ${
              isActive('/reports')
                ? 'bg-[#00A2E9] text-white shadow-md shadow-[#00A2E9]/20'
                : 'text-slate-800 hover:bg-[#EBF8FF] hover:text-[#00A2E9]'
            }`}
          >
            <svg
              class={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                isActive('/reports') ? 'text-white' : 'text-slate-800 group-hover:text-[#00A2E9]'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.2"
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>Laporan</span>
          </Link>
        </nav>
      </div>
    </aside>
  );
}
