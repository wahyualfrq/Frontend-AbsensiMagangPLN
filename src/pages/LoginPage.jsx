import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim()) {
      setErrorMessage('Email wajib diisi.');
      return;
    }

    if (!password.trim()) {
      setErrorMessage('Password wajib diisi.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      localStorage.setItem('user_email', email);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 sm:p-6 select-none font-sans"
      style={{ backgroundImage: "url('/images/image.png')" }}
    >
      {/* Dark Overlay & Subtle Blur */}
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]"></div>

      {/* Centered Glassmorphism Login Card (Matches Reference Screenshot 100%) */}
      <div className="relative z-10 w-full max-w-md bg-[#232D3B]/70 backdrop-blur-md rounded-[32px] p-8 sm:p-10 shadow-2xl border border-white/10 space-y-7">
        {/* Official PLN Logo Header (Center) */}
        <div className="flex items-center justify-center space-x-3 pt-2 pb-2">
          <img src="/images/logopln.png" alt="Logo PLN" className="h-10 sm:h-12 w-auto object-contain" />
          <span className="text-2xl sm:text-3xl font-extrabold tracking-wider text-[#00A2E9]">PLN</span>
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
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email ..."
              className="w-full py-4 px-6 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-sm sm:text-base border border-transparent transition-all duration-200 shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A2E9]/50 focus:border-[#00A2E9]"
            />
          </div>

          {/* Password Input Field */}
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password ..."
              className="w-full py-4 px-6 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-sm sm:text-base border border-transparent transition-all duration-200 shadow-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A2E9]/50 focus:border-[#00A2E9]"
            />
          </div>

          {/* Login Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 bg-[#00A2E9] hover:bg-[#0089C7] active:scale-[0.99] text-white font-extrabold rounded-2xl text-sm sm:text-base tracking-wider shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed focus:ring-2 focus:ring-[#00A2E9] focus:outline-none uppercase"
            >
              {!isSubmitting ? (
                <span>LOGIN</span>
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
