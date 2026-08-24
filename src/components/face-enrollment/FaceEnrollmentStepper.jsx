import React from 'react';

export default function FaceEnrollmentStepper({ currentStep = 2 }) {
  return (
    <div className="w-full max-w-md mx-auto py-4 select-none">
      <div className="flex items-center justify-between relative">
        {/* Connector Line 1-2 */}
        <div
          className={`absolute top-4 left-10 right-1/2 h-0.5 z-0 transition-colors duration-300 ${
            currentStep >= 2 ? 'bg-[#106386]' : 'bg-slate-200'
          }`}
        ></div>
        {/* Connector Line 2-3 */}
        <div
          className={`absolute top-4 left-1/2 right-10 h-0.5 z-0 transition-colors duration-300 ${
            currentStep >= 3 ? 'bg-[#106386]' : 'bg-slate-200'
          }`}
        ></div>

        {/* Step 1: Registration (Completed) */}
        <div className="flex flex-col items-center z-10 space-y-1">
          <div className="w-8 h-8 rounded-full bg-[#106386] text-white flex items-center justify-center font-bold text-sm shadow-2xs">
            ✓
          </div>
          <span className="text-xs font-semibold text-slate-600">Registration</span>
        </div>

        {/* Step 2: Face Enrollment (Active) */}
        <div className="flex flex-col items-center z-10 space-y-1">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm shadow-sm transition-all duration-300 ${
              currentStep === 2
                ? 'bg-[#106386] text-white ring-4 ring-[#106386]/20 scale-105'
                : currentStep > 2
                ? 'bg-[#106386] text-white'
                : 'bg-slate-200 text-slate-500'
            }`}
          >
            2
          </div>
          <span
            className={`text-xs font-extrabold transition-colors duration-300 ${
              currentStep === 2 ? 'text-slate-900' : 'text-slate-600'
            }`}
          >
            Face Enrollment
          </span>
        </div>

        {/* Step 3: Verified */}
        <div className="flex flex-col items-center z-10 space-y-1">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
              currentStep >= 3 ? 'bg-[#106386] text-white' : 'bg-slate-200 text-slate-500'
            }`}
          >
            3
          </div>
          <span
            className={`text-xs font-semibold ${
              currentStep >= 3 ? 'text-slate-900 font-extrabold' : 'text-slate-500'
            }`}
          >
            Verified
          </span>
        </div>
      </div>
    </div>
  );
}
