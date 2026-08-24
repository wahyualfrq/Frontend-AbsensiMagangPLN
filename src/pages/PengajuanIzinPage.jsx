import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PermissionForm from '../components/permission/PermissionForm';
import PermissionSuccessModal from '../components/permission/PermissionSuccessModal';
import { permissionService } from '../services/permissionService';

export default function PengajuanIzinPage() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmitPermission = async (formData) => {
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const res = await permissionService.submitPermission(formData);

      if (res && res.success) {
        setIsSubmitting(false);
        setShowSuccessModal(true);
      } else {
        setErrorMessage('Pengajuan gagal dikirim. Silakan coba lagi.');
        setIsSubmitting(false);
      }
    } catch (err) {
      setErrorMessage('Terjadi kesalahan sistem saat mengunggah pengajuan izin.');
      setIsSubmitting(false);
    }
  };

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
        <main className="flex-1 my-2 space-y-5">
          {/* Page Title (Wireframe 1) */}
          <div className="border-b border-slate-100 pb-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tracking-tight text-left">
              Pengajuan Izin
            </h1>
          </div>

          {errorMessage && (
            <div role="alert" className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-xs text-rose-700 font-semibold flex items-center space-x-2">
              <span>⚠️</span>
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form Section */}
          <PermissionForm onSubmit={handleSubmitPermission} isSubmitting={isSubmitting} />
        </main>

        {/* 3. FOOTER */}
        <footer className="w-full text-center py-4 border-t border-slate-100 mt-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-center space-x-1">
            <span>©</span>
            <span>Copyright PLN 2026 | Semua hak dilindungi</span>
          </p>
        </footer>

        {/* 4. SUCCESS MODAL OVERLAY (Wireframe 2) */}
        <PermissionSuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          onHome={() => navigate('/landing')}
        />
      </div>
    </div>
  );
}
