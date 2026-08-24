import React from 'react';

export default function ParticipantInfo({ name, university, studyProgram }) {
  const fullUniProdi = university && studyProgram ? `${university} - ${studyProgram}` : university || studyProgram || '';

  return (
    <div className="flex items-start space-x-3.5 flex-1 min-w-0">
      {/* Avatar Circle */}
      <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 shrink-0 overflow-hidden shadow-2xs mt-0.5">
        <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </div>

      {/* Name and Full University - Study Program info (No Ellipsis, Full Text Wrap) */}
      <div className="flex-1 min-w-0 space-y-0.5">
        <h3 className="text-sm font-extrabold text-slate-900 leading-snug break-words whitespace-normal">
          {name}
        </h3>
        <p className="text-[11px] font-semibold text-slate-600 leading-normal break-words whitespace-normal">
          {fullUniProdi}
        </p>
      </div>
    </div>
  );
}
