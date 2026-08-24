import React, { useState } from 'react';
import { formatAccountStatus } from '../../utils/statusFormatter';
import { accountConfirmationService } from '../../services/accountConfirmationService';

export default function AccountConfirmationDetailCard({ participant, onBack, onStatusUpdated }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionError, setActionError] = useState(null);

  if (!participant) return null;

  const statusMeta = formatAccountStatus(participant.status);
  const identityLabel = participant.identity_type
    ? `Nomor Identitas Diri (${participant.identity_type})`
    : 'Nomor Identitas Diri (NIK)';

  const handleVerifyAction = async (action) => {
    setIsSubmitting(true);
    setActionError(null);
    try {
      const res = await accountConfirmationService.verifyAccount(participant.id, action);
      if (res && res.success) {
        if (onStatusUpdated) onStatusUpdated(`Pengajuan akun ${participant.name} berhasil diubah.`);
        if (onBack) onBack();
      } else {
        setActionError('Gagal memproses validasi akun.');
      }
    } catch (err) {
      setActionError('Terjadi kesalahan saat memproses validasi akun.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 font-sans select-none">
      {/* Top Back Navigation Link */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-xs font-bold text-slate-700 hover:text-[#106386] transition cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Kembali ke daftar</span>
        </button>
      </div>

      {/* Action Error Banner */}
      {actionError && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-xs font-bold text-rose-700 flex items-center justify-between">
          <span>{actionError}</span>
          <button onClick={() => setActionError(null)} className="text-rose-500 hover:underline">
            ✕
          </button>
        </div>
      )}

      {/* 1. CANDIDATE HEADER SUMMARY CARD (Matches Wireframe 2 Header) */}
      <div className="bg-[#EAEFF4] border border-slate-300/80 rounded-3xl p-6 sm:p-7 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-center space-x-4 sm:space-x-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-200 border-2 border-slate-300 flex items-center justify-center text-slate-700 shrink-0 overflow-hidden shadow-2xs">
            <svg className="w-10 h-10 sm:w-12 sm:h-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">{participant.name}</h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              {participant.university} - {participant.study_program}
            </p>
          </div>
        </div>

        {/* Status & Submission Date Card Box */}
        <div className="bg-[#E3E8EE] border border-slate-300/70 rounded-2xl p-4 sm:p-5 space-y-3 shrink-0 min-w-[240px]">
          <div className="flex items-center justify-between space-x-3 text-xs font-bold text-slate-700">
            <span>Status</span>
            <span className={`px-3 py-1 text-xs font-extrabold rounded-full ${statusMeta.badgeClass}`}>
              {statusMeta.label}
            </span>
          </div>

          <div className="flex items-center justify-between space-x-3 text-xs font-bold text-slate-700 pt-1 border-t border-slate-300/50">
            <span>Tanggal Pengajuan</span>
            <span className="flex items-center space-x-1 font-semibold text-slate-800">
              <span>📅</span>
              <span>{participant.submission_date || '12 Juli 2026'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. READ-ONLY PARTICIPANT FORM CARD (Matches Wireframe 2 Data Peserta Magang) */}
      <div className="bg-[#EAEFF4] border border-slate-300/80 rounded-3xl p-6 sm:p-8 shadow-2xs space-y-6">
        <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Data Peserta Magang</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-bold text-slate-700">
          {/* Field 1: Identity Number */}
          <div className="space-y-2">
            <label className="block text-slate-700">{identityLabel}</label>
            <input
              type="text"
              readOnly
              disabled
              value={participant.nik || ''}
              className="w-full py-3 px-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
            />
          </div>

          {/* Field 2: Gender */}
          <div className="space-y-2">
            <label className="block text-slate-700">Jenis Kelamin</label>
            <input
              type="text"
              readOnly
              disabled
              value={participant.gender || ''}
              className="w-full py-3 px-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
            />
          </div>

          {/* Field 3: Full Name */}
          <div className="space-y-2">
            <label className="block text-slate-700">Nama Lengkap</label>
            <input
              type="text"
              readOnly
              disabled
              value={participant.name || ''}
              className="w-full py-3 px-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
            />
          </div>

          {/* Field 4: Phone */}
          <div className="space-y-2">
            <label className="block text-slate-700">No Handphone</label>
            <input
              type="text"
              readOnly
              disabled
              value={participant.phone || ''}
              className="w-full py-3 px-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
            />
          </div>

          {/* Field 5: University */}
          <div className="space-y-2">
            <label className="block text-slate-700">Asal Universitas</label>
            <input
              type="text"
              readOnly
              disabled
              value={participant.university || ''}
              className="w-full py-3 px-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
            />
          </div>

          {/* Field 6: Study Program */}
          <div className="space-y-2">
            <label className="block text-slate-700">Program Studi</label>
            <input
              type="text"
              readOnly
              disabled
              value={participant.study_program || ''}
              className="w-full py-3 px-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
            />
          </div>

          {/* Field 7: Division */}
          <div className="space-y-2">
            <label className="block text-slate-700">Divisi Penempatan</label>
            <input
              type="text"
              readOnly
              disabled
              value={participant.division || ''}
              className="w-full py-3 px-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
            />
          </div>

          {/* Field 8: Mentor */}
          <div className="space-y-2">
            <label className="block text-slate-700">Mentor</label>
            <input
              type="text"
              readOnly
              disabled
              value={participant.mentor || ''}
              className="w-full py-3 px-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
            />
          </div>

          {/* Field 9: Start Date */}
          <div className="space-y-2">
            <label className="block text-slate-700">Tanggal Mulai</label>
            <div className="relative">
              <input
                type="text"
                readOnly
                disabled
                value={participant.start_date || ''}
                className="w-full py-3 pl-10 pr-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
              />
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">📅</span>
            </div>
          </div>

          {/* Field 10: End Date */}
          <div className="space-y-2">
            <label className="block text-slate-700">Tanggal Selesai</label>
            <div className="relative">
              <input
                type="text"
                readOnly
                disabled
                value={participant.end_date || ''}
                className="w-full py-3 pl-10 pr-4 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold cursor-not-allowed opacity-90 shadow-2xs"
              />
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">📅</span>
            </div>
          </div>
        </div>

        {/* Validation Action Buttons (Visible for Pending status) */}
        {participant.status === 'pending' && (
          <div className="pt-4 border-t border-slate-300/60 flex items-center justify-end space-x-3">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => handleVerifyAction('reject')}
              className="px-6 py-3 rounded-2xl bg-rose-100 text-rose-700 font-bold text-xs hover:bg-rose-200 transition disabled:opacity-50 cursor-pointer"
            >
              Tolak Pengajuan
            </button>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => handleVerifyAction('approve')}
              className="px-6 py-3 rounded-2xl bg-[#106386] hover:bg-[#0c4e6a] text-white font-bold text-xs transition disabled:opacity-50 cursor-pointer shadow-md shadow-[#106386]/20"
            >
              {isSubmitting ? 'Memproses...' : 'Validasi Akun'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
