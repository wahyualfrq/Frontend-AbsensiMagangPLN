import React from 'react';
import { CAPTURE_STATUS } from '../../services/attendanceService';

export default function AttendanceCameraCard({
  captureStatus,
  onCapture,
  onReset,
  errorMessage,
}) {
  const isCapturing = captureStatus === CAPTURE_STATUS.CAPTURING;
  const isCaptured = captureStatus === CAPTURE_STATUS.CAPTURED;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-2xs border border-slate-200/80 space-y-6 text-center select-none">
      {/* Circular Camera Viewfinder Frame (Matches Wireframe 1-3) */}
      <div
        aria-label="Camera area untuk absensi wajah"
        className={`relative w-52 h-52 sm:w-60 sm:h-60 rounded-full border-2 mx-auto flex items-center justify-center transition-all duration-300 shadow-2xs ${
          isCaptured
            ? 'border-emerald-500 bg-emerald-50/30'
            : isCapturing
            ? 'border-[#106386] bg-slate-50'
            : 'border-slate-300 bg-slate-50/80'
        }`}
      >
        {isCapturing && (
          <div className="absolute inset-0 rounded-full border-4 border-[#106386] border-t-transparent animate-spin"></div>
        )}

        {isCaptured ? (
          <div className="flex flex-col items-center space-y-2 text-emerald-600 animate-in zoom-in-90 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center shadow-2xs">
              <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-xs font-extrabold text-slate-800">Wajah Berhasil Diambil</span>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2 text-slate-400">
            <svg className="w-20 h-20 sm:w-24 sm:h-24 stroke-slate-300" viewBox="0 0 24 24" fill="none" strokeWidth="1.2">
              <circle cx="12" cy="9" r="4.5" />
              <path strokeLinecap="round" d="M4 20c0-4 4-6.5 8-6.5s8 2.5 8 6.5" />
            </svg>
          </div>
        )}
      </div>

      {errorMessage && (
        <div role="alert" className="bg-rose-50 border border-rose-200 rounded-xl p-2.5 text-xs text-rose-700 font-semibold flex items-center justify-center space-x-1">
          <span>⚠️</span>
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Buttons: [ Ambil Wajah ]  [ Ulangi ] */}
      <div className="flex items-center justify-center gap-3 pt-1 max-w-xs mx-auto">
        <button
          type="button"
          onClick={onCapture}
          disabled={isCapturing || isCaptured}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 shadow-2xs cursor-pointer flex items-center justify-center space-x-1.5 ${
            isCaptured
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
              : 'bg-[#106386] hover:bg-[#0C4E6B] active:scale-[0.98] text-white'
          }`}
        >
          {isCapturing ? (
            <span className="flex items-center space-x-1.5" aria-live="polite">
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Mengambil...</span>
            </span>
          ) : (
            <span>Ambil Wajah</span>
          )}
        </button>

        <button
          type="button"
          onClick={onReset}
          disabled={isCapturing || !isCaptured}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 border cursor-pointer ${
            !isCaptured
              ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
              : 'bg-[#D9E4EA] hover:bg-[#C9D9E2] text-[#106386] border-slate-300/80 active:scale-[0.98]'
          }`}
        >
          Ulangi
        </button>
      </div>
    </div>
  );
}
