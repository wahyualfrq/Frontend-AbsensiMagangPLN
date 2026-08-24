import React, { useState, useRef } from 'react';
import { PERMISSION_TYPES } from '../../services/permissionService';
import DateField from './DateField';

export default function PermissionForm({ onSubmit, isSubmitting }) {
  const fileInputRef = useRef(null);

  const [type, setType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [attachment, setAttachment] = useState(null);

  // Field validation errors
  const [errors, setErrors] = useState({});

  const handleStartDateChange = (val) => {
    setStartDate(val);
    setErrors((prev) => ({ ...prev, startDate: '' }));

    // Reset endDate if current endDate is before new startDate
    if (endDate && endDate < val) {
      setEndDate('');
    }
  };

  const handleEndDateChange = (val) => {
    setEndDate(val);
    setErrors((prev) => ({ ...prev, endDate: '' }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file extensions (JPG, PNG, PDF)
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Format file tidak didukung. Gunakan JPG, PNG, atau PDF.',
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, attachment: '' }));
    setAttachment(file);
  };

  const handleRemoveFile = () => {
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validateForm = () => {
    const newErrors = {};

    if (!type) newErrors.type = 'Jenis pengajuan wajib dipilih.';
    if (!startDate) newErrors.startDate = 'Tanggal mulai wajib diisi.';
    if (!endDate) newErrors.endDate = 'Tanggal selesai wajib diisi.';

    if (startDate && endDate && endDate < startDate) {
      newErrors.endDate = 'Tanggal selesai tidak boleh sebelum tanggal mulai.';
    }

    if (!reason.trim()) newErrors.reason = 'Alasan pengajuan wajib diisi.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    onSubmit({
      type,
      startDate,
      endDate,
      reason,
      attachment,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left select-none">
      {/* White Form Container Card (Matches Wireframe 1) */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-2xs border border-slate-200/80 space-y-5">
        {/* Field 1: Jenis Pengajuan */}
        <div className="space-y-1.5">
          <label htmlFor="permission_type" className="block text-xs sm:text-sm font-extrabold text-slate-800">
            Jenis Pengajuan *
          </label>
          <div className="relative">
            <select
              id="permission_type"
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setErrors((prev) => ({ ...prev, type: '' }));
              }}
              className={`w-full py-3.5 px-4 bg-slate-100/90 border rounded-2xl text-xs sm:text-sm font-bold text-slate-800 focus:ring-2 focus:ring-[#106386] focus:bg-white focus:outline-none appearance-none transition-all cursor-pointer ${
                errors.type ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <option value="" disabled>
                Pilih jenis pengajuan
              </option>
              {PERMISSION_TYPES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {/* Custom Chevron Indicator */}
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {errors.type && <p className="text-[11px] font-semibold text-rose-600 pl-1">{errors.type}</p>}
        </div>

        {/* Field 2: Dari & Sampai (Reusable DateField Component) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Dari */}
          <DateField
            id="start_date"
            label="Dari"
            value={startDate}
            onChange={handleStartDateChange}
            error={errors.startDate}
          />

          {/* Sampai */}
          <DateField
            id="end_date"
            label="Sampai"
            value={endDate}
            min={startDate}
            onChange={handleEndDateChange}
            error={errors.endDate}
          />
        </div>

        {/* Field 3: Alasan (Textarea) */}
        <div className="space-y-1.5">
          <label htmlFor="permission_reason" className="block text-xs sm:text-sm font-extrabold text-slate-800">
            Alasan *
          </label>
          <textarea
            id="permission_reason"
            rows={4}
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setErrors((prev) => ({ ...prev, reason: '' }));
            }}
            placeholder="Masukkan alasan pengajuan..."
            className={`w-full p-4 bg-slate-100/90 border rounded-2xl text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-[#106386] focus:bg-white focus:outline-none transition-all min-h-[110px] resize-y ${
              errors.reason ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200'
            }`}
          />
          {errors.reason && <p className="text-[11px] font-semibold text-rose-600 pl-1">{errors.reason}</p>}
        </div>

        {/* Field 4: Upload Lampiran (Opsional) */}
        <div className="space-y-1.5">
          <label className="block text-xs sm:text-sm font-extrabold text-slate-800">
            Upload Lampiran <span className="text-xs font-semibold text-slate-400">(opsional)</span>
          </label>

          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          {!attachment ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="bg-slate-100/80 hover:bg-slate-100 border-2 border-dashed border-slate-300 hover:border-[#106386] rounded-2xl p-6 text-center space-y-2 cursor-pointer transition-colors duration-200 group"
            >
              <div className="w-10 h-10 rounded-full bg-white text-slate-500 group-hover:text-[#106386] flex items-center justify-center mx-auto shadow-2xs">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-700 group-hover:text-[#106386] transition-colors">
                  Klik untuk memilih file atau drop di sini
                </p>
                <p className="text-[11px] font-semibold text-slate-400 mt-0.5">JPG, PNG atau PDF</p>
              </div>
            </div>
          ) : (
            <div className="bg-[#EBF8FF] border border-[#BAE6FD] rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3 truncate">
                <span className="text-xl">📄</span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">{attachment.name}</span>
              </div>
              <button
                type="button"
                onClick={handleRemoveFile}
                className="text-xs font-extrabold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-xl transition cursor-pointer shrink-0"
              >
                Hapus
              </button>
            </div>
          )}
          {errors.attachment && <p className="text-[11px] font-semibold text-rose-600 pl-1">{errors.attachment}</p>}
        </div>
      </div>

      {/* Submit Button [ Kirim Pengajuan ] */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-6 bg-[#106386] hover:bg-[#0C4E6B] active:scale-[0.99] text-white font-extrabold rounded-2xl text-sm sm:text-base tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-75 flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            <span className="flex items-center space-x-2" aria-live="polite">
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Mengirim Pengajuan...</span>
            </span>
          ) : (
            <span>Kirim Pengajuan</span>
          )}
        </button>
      </div>
    </form>
  );
}
