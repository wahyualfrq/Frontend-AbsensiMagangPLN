import React from 'react';

export default function FaceCaptureCard({
  directionConfig,
  captureStatus,
  onCapture,
  errorMessage,
}) {
  const isCapturing = captureStatus === 'capturing';

  return (
    <div className="bg-[#EBF1F5] rounded-3xl p-6 sm:p-8 shadow-2xs border border-slate-200/60 space-y-6 text-center transition-all duration-300">
      {/* 1. White Circular Camera Viewfinder (Matches Wireframe 1, 2, 3) */}
      <div className="relative w-52 h-52 sm:w-60 sm:h-60 bg-white rounded-full mx-auto flex items-center justify-center shadow-2xs border border-slate-100/80 group transition-all duration-300">
        {/* Animated Scan Ring when capturing */}
        {isCapturing && (
          <div className="absolute inset-0 rounded-full border-4 border-[#106386] border-t-transparent animate-spin"></div>
        )}

        {/* Camera Vector Icon (Matches Wireframe) */}
        <div className="flex flex-col items-center justify-center text-[#106386] transition-transform duration-300">
          <svg className="w-20 h-20 sm:w-24 sm:h-24 stroke-[#106386]" viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" strokeWidth="1.8" />
          </svg>
        </div>
      </div>

      {/* 2. Direction Title & Instruction Text */}
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#106386] tracking-tight">
          {directionConfig.title}
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-slate-600">
          {directionConfig.instruction}
        </p>
      </div>

      {/* Error Alert Message (if any) */}
      {errorMessage && (
        <div role="alert" className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-xs text-rose-700 font-semibold flex items-center justify-center space-x-1.5 animate-in fade-in duration-200">
          <span>⚠️</span>
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 3. Action Button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onCapture}
          disabled={isCapturing}
          className="w-full py-4 px-6 bg-[#106386] hover:bg-[#0C4E6B] active:scale-[0.99] text-white font-extrabold rounded-2xl text-sm sm:text-base tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed focus:ring-2 focus:ring-[#106386] focus:outline-none"
        >
          {!isCapturing ? (
            <span>Ambil Foto {directionConfig.title}</span>
          ) : (
            <span className="flex items-center space-x-2" aria-live="polite">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Memproses Foto...</span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
