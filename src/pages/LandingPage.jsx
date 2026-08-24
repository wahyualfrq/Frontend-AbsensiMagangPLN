import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ATTENDANCE_OPTIONS = [
  {
    id: 'hadir',
    title: 'HADIR',
    description: 'Absen di Kantor dengan face recognition + lokasi',
    route: '/attendance/hadir',
    icon: (
      <svg className="w-7 h-7 text-[#106386]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
        <circle cx="12" cy="10" r="2.5" strokeWidth="2.2" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M8 17c0-2.2 1.8-4 4-4s4 1.8 4 4" />
      </svg>
    ),
  },
  {
    id: 'wfh',
    title: 'WFH',
    description: 'Absen dari rumah menggunakan face recognition',
    route: '/attendance/wfh',
    icon: (
      <svg className="w-7 h-7 text-[#106386]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="3" y="4" width="18" height="12" rx="2" strokeWidth="2.2" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M2 20h20" />
      </svg>
    ),
  },
  {
    id: 'izin',
    title: 'Izin / Sakit',
    description: 'Mengajukan perizinan',
    route: '/leave-requests',
    icon: (
      <svg className="w-7 h-7 text-[#106386]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 'pulang',
    title: 'Pulang',
    description: 'Absen pulang menggunakan face recognition + lokasi',
    route: '/attendance/pulang',
    icon: (
      <svg className="w-7 h-7 text-[#106386]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
    ),
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [showChoiceStep, setShowChoiceStep] = useState(false);

  // Realtime Clock State for Attendance Choice step
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${hours}.${minutes}.${seconds}`);

      const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const months = [
        'Januari',
        'Februari',
        'Maret',
        'April',
        'Mei',
        'Juni',
        'Juli',
        'Agustus',
        'September',
        'Oktober',
        'November',
        'Desember',
      ];
      const dayName = days[now.getDay()];
      const dateNum = String(now.getDate()).padStart(2, '0');
      const monthName = months[now.getMonth()];
      const year = now.getFullYear();

      setCurrentDate(`${dayName}, ${dateNum} ${monthName} ${year}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full min-h-screen bg-white text-slate-800 font-sans flex justify-center select-none">
      <div className="w-full max-w-xl min-h-screen mx-auto flex flex-col justify-between p-4 sm:p-6 lg:p-8 box-border">
        {/* 1. HEADER (Top Left: PLN Logo | SIMAGANG) */}
        <header className="flex items-center space-x-3 w-full pt-1 pb-4">
          <img src="/images/logopln.png" alt="Logo PLN" className="h-8 sm:h-9 w-auto object-contain" />
          <span className="text-slate-300 font-light text-xl sm:text-2xl">|</span>
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#0B2545]">SIMAGANG</span>
        </header>

        {/* 2. MAIN CONTENT */}
        <main className="flex-1 flex flex-col items-center justify-center my-auto py-6 space-y-6 sm:space-y-8 w-full text-center">
          {!showChoiceStep ? (
            /* STEP 1: WELCOME SCREEN & ACCOUNT QUESTION */
            <div className="w-full space-y-6 sm:space-y-7 animate-in fade-in zoom-in-95 duration-200">
              {/* Title & Subtitle */}
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#106386] tracking-tight">Selamat Datang</h1>
                <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed max-w-sm mx-auto">
                  Silahkan pilih menu dibawah untuk melanjutkan proses
                </p>
              </div>

              {/* Face Recognition Illustration Container */}
              <div className="w-56 h-56 sm:w-64 sm:h-64 bg-[#EBF1F5] rounded-3xl flex items-center justify-center p-6 mx-auto shadow-2xs hover:scale-[1.01] transition-transform duration-200">
                <svg className="w-full h-full text-[#222222]" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Ilustrasi Face Recognition">
                  <path d="M24 36 V24 H36" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M96 36 V24 H84" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M24 84 V96 H36" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M96 84 V96 H84" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

                  <circle cx="60" cy="46" r="15" fill="currentColor" />
                  <path d="M36 84 C36 68 46 66 60 66 C74 66 84 68 84 84 Z" fill="currentColor" />

                  <line x1="22" y1="56" x2="98" y2="56" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Question & Action Buttons */}
              <div className="space-y-4 pt-2">
                <p className="text-sm sm:text-base font-bold text-slate-800">Apakah sudah memiliki akun ?</p>

                <div className="flex flex-row items-center justify-center gap-3 sm:gap-4 max-w-sm mx-auto">
                  {/* Button 1: Sudah */}
                  <button
                    type="button"
                    onClick={() => setShowChoiceStep(true)}
                    className="flex-1 py-3.5 px-6 bg-[#EBF1F5] hover:bg-[#DCE6ED] active:bg-[#D0DEE7] text-[#106386] font-bold rounded-2xl text-sm sm:text-base flex items-center justify-center space-x-2 transition-all duration-150 shadow-2xs hover:shadow-xs hover:scale-[1.02] cursor-pointer"
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 16l4-4m0 0l-4-4m4 4H3m6 4v1a3 3 0 003 3h6a3 3 0 003-3V7a3 3 0 00-3-3h-6a3 3 0 00-3 3v1" />
                    </svg>
                    <span>Sudah</span>
                  </button>

                  {/* Button 2: Belum */}
                  <button
                    type="button"
                    onClick={() => navigate('/register')}
                    className="flex-1 py-3.5 px-6 bg-[#EBF1F5] hover:bg-[#DCE6ED] active:bg-[#D0DEE7] text-[#106386] font-bold rounded-2xl text-sm sm:text-base flex items-center justify-center space-x-2 transition-all duration-150 shadow-2xs hover:shadow-xs hover:scale-[1.02] cursor-pointer"
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    <span>Belum</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* STEP 2: PILIH JENIS KEHADIRAN (MATCHES WIREFRAME 100%) */
            <div className="w-full space-y-6 animate-in fade-in zoom-in-95 duration-200">
              {/* Realtime Clock Banner Card */}
              <div className="bg-[#D9DDE2]/90 border border-slate-300/80 rounded-3xl p-6 text-center space-y-2 shadow-2xs">
                <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-mono">{currentTime || '12.45.30'}</div>
                <div className="text-xs sm:text-sm font-bold text-slate-600">{currentDate || 'Selasa, 04 Agustus 2026'}</div>

                <div className="pt-1">
                  <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 bg-white/90 border border-slate-300/80 text-[11px] font-bold text-slate-700 rounded-full shadow-2xs">
                    <span>📍</span>
                    <span>PLN UID S2JB</span>
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-300/60 mt-3 text-[11px] font-bold text-slate-600">
                  <span>Jam Masuk : 08.00 WIB</span>
                  <span>Jam Keluar : 16.30 WIB</span>
                </div>
              </div>

              {/* Section Header Title (Left-aligned as in Wireframe) */}
              <div className="flex items-center justify-between px-1 pt-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tracking-tight text-left">
                  Pilih jenis kehadiran
                </h2>
                <button
                  type="button"
                  onClick={() => setShowChoiceStep(false)}
                  className="text-xs font-extrabold text-slate-500 hover:text-slate-800 transition underline cursor-pointer"
                >
                  ← Kembali
                </button>
              </div>

              {/* 4 Attendance Option Cards (Data-driven array mapping) */}
              <div className="space-y-4 text-left">
                {ATTENDANCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => navigate(opt.route)}
                    className="w-full bg-white border border-slate-200/90 hover:border-[#106386] rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex items-center space-x-4 cursor-pointer group text-left focus:ring-2 focus:ring-[#106386] focus:outline-none"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#EBF8FF] border border-[#BAE6FD]/60 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                      {opt.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-[#106386] transition-colors">
                        {opt.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-slate-500 leading-snug">
                        {opt.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* 3. FOOTER */}
        <footer className="w-full text-center py-4 border-t border-slate-100 mt-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-center space-x-1">
            <span>©</span>
            <span>Copyright PLN 2026 | Semua hak dilindungi</span>
          </p>
        </footer>
      </div>
    </div>
  );
}
