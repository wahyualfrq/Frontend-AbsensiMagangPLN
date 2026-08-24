import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function VerifiedPage() {
  const navigate = useNavigate();
  const [savedData, setSavedData] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('registration_data');
    if (raw) {
      try {
        setSavedData(JSON.parse(raw));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans flex flex-col justify-between p-4 sm:p-6 lg:p-8 select-none">
      {/* 1. HEADER (Top Left: PLN Logo | SIMAGANG) */}
      <header className="flex items-center space-x-3 w-full max-w-xl mx-auto pt-1 pb-4">
        <img src="/images/logopln.png" alt="Logo PLN" className="h-8 sm:h-9 w-auto object-contain" />
        <span className="text-slate-300 font-light text-xl sm:text-2xl">|</span>
        <span className="text-xl sm:text-2xl font-black tracking-tight text-[#0B2545]">SIMAGANG</span>
      </header>

      {/* 2. STEPPER PROGRESS (Step 3: Verified Active) */}
      <div className="w-full max-w-md mx-auto py-4">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-4 left-10 right-1/2 h-0.5 bg-[#106386] z-0"></div>
          <div className="absolute top-4 left-1/2 right-10 h-0.5 bg-[#106386] z-0"></div>

          {/* Step 1: Registration */}
          <div className="flex flex-col items-center z-10 space-y-1">
            <div className="w-8 h-8 rounded-full bg-[#106386] text-white flex items-center justify-center font-bold text-sm">
              ✓
            </div>
            <span className="text-xs font-semibold text-slate-600">Registration</span>
          </div>

          {/* Step 2: Face Enrollment */}
          <div className="flex flex-col items-center z-10 space-y-1">
            <div className="w-8 h-8 rounded-full bg-[#106386] text-white flex items-center justify-center font-bold text-sm">
              ✓
            </div>
            <span className="text-xs font-semibold text-slate-600">Face Enrollment</span>
          </div>

          {/* Step 3: Verified */}
          <div className="flex flex-col items-center z-10 space-y-1">
            <div className="w-8 h-8 rounded-full bg-[#106386] text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
              3
            </div>
            <span className="text-xs font-extrabold text-slate-900">Verified</span>
          </div>
        </div>
      </div>

      {/* 3. MAIN CONTENT: VERIFIED SUCCESS CARD */}
      <main className="flex-1 max-w-xl w-full mx-auto my-4 space-y-6 text-center">
        <div className="bg-[#EBF1F5] rounded-3xl p-8 sm:p-10 shadow-2xs border border-slate-200/60 space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tracking-tight">
              Pendaftaran Berhasil!
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 max-w-sm mx-auto leading-relaxed">
              Data pendaftaran dan foto wajah Anda telah berhasil disimpan dan sedang menunggu validasi oleh Admin PLN.
            </p>
          </div>

          {savedData && (
            <div className="bg-white rounded-2xl p-4 text-left text-xs space-y-2 border border-slate-200/80 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Nama:</span>
                <span className="font-extrabold text-slate-900">{savedData.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Identitas ({savedData.identityType}):</span>
                <span className="font-extrabold text-slate-900">{savedData.identityNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Universitas:</span>
                <span className="font-extrabold text-slate-900">{savedData.university}</span>
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full py-4 px-6 bg-[#106386] hover:bg-[#0C4E6B] text-white font-extrabold rounded-2xl text-sm sm:text-base tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </main>

      {/* 4. FOOTER */}
      <footer className="w-full text-center py-4 border-t border-slate-100 mt-6">
        <p className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-center space-x-1">
          <span>©</span>
          <span>Copyright PLN 2026 | Semua hak dilindungi</span>
        </p>
      </footer>
    </div>
  );
}
