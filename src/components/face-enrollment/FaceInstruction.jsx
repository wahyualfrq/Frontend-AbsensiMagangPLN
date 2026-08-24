import React from 'react';
import { FACE_INSTRUCTIONS } from '../../services/faceEnrollmentService';

export default function FaceInstruction() {
  return (
    <div className="bg-[#EBF1F5] rounded-3xl p-6 sm:p-8 shadow-2xs border border-slate-200/60 space-y-4 text-left">
      <div className="space-y-1">
        <h3 className="text-base sm:text-lg font-extrabold text-[#0B2545] tracking-tight">
          Petunjuk pengambilan wajah
        </h3>
        <p className="text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed">
          Ikuti panduan berikut agar wajah dapat dikenali oleh sistem secara optimal
        </p>
      </div>

      <div className="space-y-2.5 pt-1">
        {FACE_INSTRUCTIONS.map((text, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl py-3.5 px-4 flex items-center space-x-3 shadow-2xs border border-slate-200/60 transition-transform duration-150 hover:scale-[1.01]"
          >
            <div className="w-5 h-5 rounded-full bg-[#EBF8FF] text-[#106386] flex items-center justify-center font-bold text-xs shrink-0">
              ✓
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
