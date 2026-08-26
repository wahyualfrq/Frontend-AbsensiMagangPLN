import React, { useState } from 'react';
import { formatAccountStatus } from '../../utils/statusFormatter';

export default function FileReviewPanel({
  item,
  onClose,
  onOpenValidateModal,
  onOpenRejectModal,
  isMonitoringMode = false,
}) {
  const [adminNotes, setAdminNotes] = useState(item?.admin_notes || '');

  if (!item) return null;

  const statusMeta = formatAccountStatus(item.status);
  const isPending = item.status === 'pending';
  const isVerified = item.status === 'verified' || item.status === 'active' || item.status === 'approved';
  const isRejected = item.status === 'rejected';

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-xl space-y-5 font-sans select-none relative animate-in slide-in-from-right-4 duration-200">
      {/* 1. Header Bar: Title & Close Button */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">File Review</h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 flex items-center justify-center transition cursor-pointer"
            aria-label="Tutup File Review"
          >
            ✕
          </button>
        )}
      </div>

      {/* 2. Participant Profile Header Card */}
      <div className="text-center space-y-2 py-2 border-b border-slate-100">
        <div className="w-16 h-16 rounded-full bg-slate-200 border-2 border-slate-300 flex items-center justify-center mx-auto text-slate-700 overflow-hidden shadow-2xs">
          <svg className="w-10 h-10 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-900">{item.name}</h3>
          <p className="text-xs font-semibold text-slate-600">
            {item.university} - {item.study_program}
          </p>
        </div>
        <div>
          <span className={`inline-block px-3.5 py-0.5 text-xs font-extrabold rounded-full ${statusMeta.badgeClass}`}>
            {statusMeta.label}
          </span>
        </div>
      </div>

      {/* 3. Attachment File Review Section */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-700">Lampiran Dokumen</h4>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
          {item.attachment_type === 'pdf' ? (
            <div className="space-y-3">
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center space-x-3 text-left">
                <div className="w-10 h-10 rounded-lg bg-rose-500 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                  PDF
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-extrabold text-slate-900 truncate">{item.attachment_name || 'Surat Keterangan Sakit.pdf'}</p>
                  <p className="text-[10px] text-slate-500 font-semibold">Dokumen PDF Terlampir</p>
                </div>
              </div>
              <div className="w-full h-48 bg-slate-200/70 rounded-xl border border-slate-300 flex items-center justify-center text-xs font-bold text-slate-600">
                📄 Preview Viewer PDF Document
              </div>
            </div>
          ) : item.attachment_type === 'image' ? (
            <div className="space-y-2">
              <div className="w-full h-48 bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden">
                <div className="text-center p-4">
                  <span className="text-3xl block">🖼️</span>
                  <span className="text-xs font-extrabold text-slate-800">{item.attachment_name || 'Dokumen.jpg'}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-8 text-slate-400 space-y-1">
              <span className="text-2xl block">📎</span>
              <p className="text-xs font-bold text-slate-600">Tidak ada lampiran</p>
            </div>
          )}
        </div>
      </div>

      {/* 4. Submission Information List */}
      <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4 space-y-2 text-xs font-semibold text-slate-700">
        <div className="flex justify-between py-1 border-b border-slate-200/60">
          <span className="text-slate-500">Jenis Pengajuan</span>
          <span className="font-extrabold text-slate-900">{item.request_type || 'Sakit'}</span>
        </div>
        <div className="flex justify-between py-1 border-b border-slate-200/60">
          <span className="text-slate-500">Tanggal Mulai</span>
          <span className="font-bold text-slate-800">{item.start_date || '14 Agustus 2026'}</span>
        </div>
        <div className="flex justify-between py-1 border-b border-slate-200/60">
          <span className="text-slate-500">Tanggal Selesai</span>
          <span className="font-bold text-slate-800">{item.end_date || '14 Agustus 2026'}</span>
        </div>
        <div className="flex justify-between py-1 border-b border-slate-200/60">
          <span className="text-slate-500">Alasan</span>
          <span className="font-bold text-slate-800 text-right max-w-[200px]">{item.reason || '-'}</span>
        </div>
        {isRejected && item.rejection_reason && (
          <div className="flex justify-between py-1 text-rose-600">
            <span>Alasan Penolakan</span>
            <span className="font-extrabold text-right max-w-[200px]">{item.rejection_reason}</span>
          </div>
        )}
      </div>

      {/* 5. Catatan Admin Input (Only for Admin Mode, Hidden for Monitoring Mode) */}
      {isPending && !isMonitoringMode && (
        <div className="space-y-1.5 text-left">
          <label className="block text-xs font-bold text-slate-800">Catatan admin (opsional)</label>
          <textarea
            rows={2}
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
            placeholder="Masukkan catatan..."
            className="w-full p-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#106386] focus:bg-white transition"
          ></textarea>
        </div>
      )}

      {/* 6. Action Buttons for Admin (Hidden for Monitoring Mode) */}
      {!isMonitoringMode && (
        isPending ? (
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenValidateModal && onOpenValidateModal(adminNotes)}
              className="py-3 px-4 rounded-2xl bg-[#22C55E] hover:bg-[#16a34a] text-white font-extrabold text-xs transition cursor-pointer shadow-md shadow-emerald-500/20 text-center"
            >
              VALIDASI
            </button>
            <button
              type="button"
              onClick={() => onOpenRejectModal && onOpenRejectModal(adminNotes)}
              className="py-3 px-4 rounded-2xl bg-[#EF4444] hover:bg-rose-600 text-white font-extrabold text-xs transition cursor-pointer shadow-md shadow-rose-500/20 text-center"
            >
              INVALIDASI
            </button>
          </div>
        ) : isVerified ? (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-center text-xs font-extrabold text-emerald-700">
            ✓ Pengajuan telah divalidasi.
          </div>
        ) : (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-center text-xs font-extrabold text-rose-700">
            ✕ Pengajuan telah ditolak.
          </div>
        )
      )}
    </div>
  );
}
