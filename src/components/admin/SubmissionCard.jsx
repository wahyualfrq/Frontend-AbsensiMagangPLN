import React from 'react';
import ParticipantInfo from './ParticipantInfo';
import { formatAccountStatus } from '../../utils/statusFormatter';

export default function SubmissionCard({ item, isSelected, onClick }) {
  if (!item) return null;

  const statusMeta = formatAccountStatus(item.status);

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-5 border transition-all duration-200 cursor-pointer select-none font-sans space-y-4 min-w-0 flex flex-col justify-between ${
        isSelected
          ? 'bg-white border-2 border-[#106386] shadow-md shadow-[#106386]/10'
          : 'bg-[#EAEFF4] border-slate-300/80 hover:bg-white hover:border-slate-300 hover:shadow-2xs'
      }`}
    >
      {/* Top Section: Participant Info (Avatar + Name + Uni/Prodi) & Status Badge */}
      <div className="flex items-start justify-between gap-3">
        <ParticipantInfo
          name={item.name}
          university={item.university}
          studyProgram={item.study_program}
        />

        {/* Status Badge (flex-shrink-0, whitespace-nowrap) */}
        <span className={`px-3 py-1 text-[11px] font-extrabold rounded-full shrink-0 whitespace-nowrap ${statusMeta.badgeClass}`}>
          {statusMeta.label.toUpperCase()}
        </span>
      </div>

      {/* Bottom Section: Submission Details List */}
      <div className="pt-3 border-t border-slate-200/80 space-y-2 text-xs font-medium">
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-500 shrink-0">Jenis pengajuan:</span>
          <span className="font-extrabold text-slate-900 text-right break-words min-w-0">
            {item.request_type || 'Pendaftaran Akun'}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-500 shrink-0">Status:</span>
          <span className="font-bold text-slate-800 text-right break-words min-w-0">
            {statusMeta.label}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-500 shrink-0">Tanggal pengajuan:</span>
          <span className="font-semibold text-slate-700 text-right break-words min-w-0">
            {item.submission_date || '12 Juli 2026'}
          </span>
        </div>
      </div>
    </div>
  );
}
