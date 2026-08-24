import React from 'react';

export default function ReportExportButtons({
  isExportingExcel,
  isExportingPdf,
  onExportExcel,
  onExportPdf,
}) {
  return (
    <div className="flex items-center space-x-2.5 font-sans select-none">
      {/* Export Excel Button */}
      <button
        type="button"
        disabled={isExportingExcel || isExportingPdf}
        onClick={onExportExcel}
        className="px-4 py-2.5 rounded-2xl bg-[#E6F4EA] hover:bg-[#d5ebd9] text-[#16A34A] border border-[#BBF7D0] font-extrabold text-xs transition shadow-2xs flex items-center space-x-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="text-sm">📊</span>
        <span>{isExportingExcel ? 'Menyiapkan Excel...' : 'Export Excel'}</span>
      </button>

      {/* Export PDF Button */}
      <button
        type="button"
        disabled={isExportingPdf || isExportingExcel}
        onClick={onExportPdf}
        className="px-4 py-2.5 rounded-2xl bg-[#FCE8E6] hover:bg-[#fad5d2] text-[#D93025] border border-[#FAD2CF] font-extrabold text-xs transition shadow-2xs flex items-center space-x-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="text-sm">📄</span>
        <span>{isExportingPdf ? 'Menyiapkan PDF...' : 'Export PDF'}</span>
      </button>
    </div>
  );
}
