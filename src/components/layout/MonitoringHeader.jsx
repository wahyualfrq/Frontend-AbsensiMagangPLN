import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { monitoringAuth } from '../../auth/monitoringAuth';

export default function MonitoringHeader({ searchVal, setSearchVal, notificationCount = 0 }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const handleLogout = () => {
    monitoringAuth.logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="bg-[#EBF1F5] py-3.5 px-4 sm:px-6 lg:px-8 flex items-center justify-between font-sans shadow-2xs border-b border-slate-200/80">
      {/* Search Input Bar */}
      <div className="flex items-center space-x-3 flex-1 max-w-md">
        <form onSubmit={handleSearchSubmit} className="w-full relative flex items-center">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchVal || ''}
            onChange={(e) => setSearchVal && setSearchVal(e.target.value)}
            placeholder="Search ..."
            className="w-full py-2.5 pl-10 pr-4 bg-white border border-slate-300/90 rounded-2xl text-xs font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] focus:bg-white transition-all shadow-2xs"
          />
        </form>
      </div>

      {/* Right Section: Notification & User Pill */}
      <div className="flex items-center space-x-3 pl-4">
        {/* Monitoring Role Badge Pill */}
        <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300/80 text-amber-900 text-xs font-extrabold shadow-2xs">
          👁️ Monitoring (Read-Only)
        </span>

        {/* Monitoring User Profile Button & Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center space-x-2 bg-white border border-slate-300 rounded-xl px-3 py-1.5 shadow-2xs hover:bg-slate-50 transition cursor-pointer focus:outline-none"
          >
            <div className="w-6 h-6 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center text-[10px] shrink-0">
              M
            </div>
            <span className="text-xs font-bold text-slate-800 pr-1 truncate max-w-[140px]">Monitoring</span>
            <svg
              className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {profileOpen && (
            <div
              className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 divide-y divide-slate-100 font-sans"
              onMouseLeave={() => setProfileOpen(false)}
            >
              <div className="px-4 py-2.5 text-xs">
                <p className="font-extrabold text-slate-900 truncate">Monitoring PLN</p>
                <p className="text-slate-500 text-[11px] font-semibold truncate">monitoring@pln.ac.id</p>
                <span className="inline-block mt-1 text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  Role: Monitoring
                </span>
              </div>

              <div className="py-1">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-left flex items-center space-x-2 px-4 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                >
                  <svg className="w-4 h-4 text-rose-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
