import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { monitoringAuth } from '../auth/monitoringAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setErrorMessage('Email dan password wajib diisi.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      // Pure Local Dummy Authentication
      const res = monitoringAuth.login(trimmedEmail, trimmedPassword);

      if (res && res.success) {
        if (res.role === 'monitoring') {
          navigate('/monitoring');
        } else if (res.role === 'admin') {
          navigate('/dashboard');
        } else {
          navigate('/dashboard');
        }
      } else {
        setErrorMessage(res?.message || 'Email atau password salah');
      }
    }, 400);
  };

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 sm:p-6 select-none font-sans"
      style={{ backgroundImage: "url('/images/image.png')" }}
    >
      {/* Dark Overlay & Subtle Blur */}
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]"></div>

      {/* Centered Glassmorphism Login Card */}
      <div className="relative z-10 w-full max-w-md bg-[#232D3B]/70 backdrop-blur-md rounded-[32px] p-8 sm:p-10 shadow-2xl border border-white/10 space-y-7">
        {/* Official PLN Logo Header (Center) */}
        <div className="flex flex-col items-center justify-center space-y-2 pt-2 pb-2">
          <div className="flex items-center justify-center space-x-3">
            <img src="/images/logopln.png" alt="Logo PLN" className="h-10 sm:h-12 w-auto object-contain" />
            <span className="text-2xl sm:text-3xl font-extrabold tracking-wider text-[#00A2E9]">PLN</span>
          </div>
          <p className="text-xs text-slate-300 font-semibold tracking-wide uppercase">Sistem Informasi Magang PLN</p>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-semibold flex items-center space-x-2 backdrop-blur-xs">
            <svg className="w-4 h-4 text-rose-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email Input Field */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 ml-1">Email SIMAGANG</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="Masukkan email SIMAGANG"
              className="w-full py-3.5 px-5 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-sm border border-transparent transition-all duration-200 shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A2E9]/50 focus:border-[#00A2E9]"
            />
          </div>

          {/* Password Input Field with Show/Hide Toggle */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 ml-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Masukkan password"
                className="w-full py-3.5 pl-5 pr-12 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-sm border border-transparent transition-all duration-200 shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A2E9]/50 focus:border-[#00A2E9]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition cursor-pointer p-1"
                title={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.025 10.025 0 013.682-.863c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m-3.418-3.418a3 3 0 00-4.243-4.243M9.878 9.878l4.242 4.242M3 3l18 18" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={isSubmitting || !isFormValid}
              className="w-full py-4 px-6 bg-[#00A2E9] hover:bg-[#0089C7] active:scale-[0.99] text-white font-extrabold rounded-2xl text-sm sm:text-base tracking-wider shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-[#00A2E9] focus:outline-none uppercase"
            >
              {!isSubmitting ? (
                <span>MASUK</span>
              ) : (
                <span className="flex items-center space-x-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>MEMPROSES...</span>
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
