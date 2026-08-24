import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const mockDivisions = [
  { id: '1', name: 'Niaga' },
  { id: '2', name: 'Keuangan & Anggaran' },
  { id: '3', name: 'Keselamatan & Kesehatan Kerja (K3)' },
  { id: '4', name: 'Distribusi' },
  { id: '5', name: 'Perencanaan & Pengadaan' },
  { id: '6', name: 'Komunikasi & TJSL' },
  { id: '7', name: 'Aset, Properti & Umum' },
  { id: '8', name: 'ULP Ampera' },
  { id: '9', name: 'Hukum (UP3)' },
  { id: '10', name: 'HCBP (UP3)' },
];

export default function RegistrationPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    identityType: 'KTP',
    identityNumber: '',
    fullName: '',
    gender: '',
    university: '',
    studyProgram: '',
    phoneNumber: '',
    divisionId: '',
    mentorName: '',
    startDate: '',
    endDate: '',
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateSingleField(field, formData[field]);
  };

  const handleChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (touched[field]) {
      validateSingleField(field, value, updated);
    }
  };

  const validateSingleField = (field, value, currentData = formData) => {
    let err = '';

    if (field === 'identityNumber') {
      const val = (value || '').trim();
      if (currentData.identityType === 'KTP') {
        if (!val) err = 'Nomor NIK wajib diisi.';
        else if (!/^[0-9]+$/.test(val)) err = 'Nomor NIK hanya boleh berisi angka.';
        else if (val.length !== 16) err = 'Nomor NIK harus 16 digit.';
      } else if (currentData.identityType === 'NIM/NPM') {
        if (!val) err = 'Nomor NIM/NPM wajib diisi.';
      } else {
        if (!val) err = 'Nomor identitas wajib diisi.';
      }
    } else if (field === 'fullName') {
      if (!value.trim()) err = 'Nama lengkap wajib diisi.';
      else if (value.trim().length < 3) err = 'Nama minimal 3 karakter.';
    } else if (field === 'gender') {
      if (!value) err = 'Silakan pilih jenis kelamin.';
    } else if (field === 'university') {
      if (!value.trim()) err = 'Asal universitas wajib diisi.';
    } else if (field === 'studyProgram') {
      if (!value.trim()) err = 'Program studi wajib diisi.';
    } else if (field === 'phoneNumber') {
      const val = (value || '').trim();
      if (!val) err = 'Nomor HP wajib diisi.';
      else if (!/^[0-9]+$/.test(val)) err = 'Nomor HP hanya boleh berisi angka.';
      else if (val.length < 10 || val.length > 15) err = 'Masukkan nomor HP yang valid (10-15 digit).';
    } else if (field === 'divisionId') {
      if (!value) err = 'Silakan pilih divisi penempatan.';
    } else if (field === 'mentorName') {
      if (!value.trim()) err = 'Nama mentor wajib diisi.';
    } else if (field === 'startDate') {
      if (!value) err = 'Tanggal Mulai wajib diisi.';
    } else if (field === 'endDate') {
      if (!value) err = 'Tanggal Selesai wajib diisi.';
      else if (currentData.startDate && value < currentData.startDate) {
        err = 'Tanggal selesai tidak boleh sebelum tanggal mulai.';
      }
    }

    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const validateAll = () => {
    const allErrors = {};

    const nikVal = (formData.identityNumber || '').trim();
    if (formData.identityType === 'KTP') {
      if (!nikVal) allErrors.identityNumber = 'Nomor NIK wajib diisi.';
      else if (!/^[0-9]+$/.test(nikVal)) allErrors.identityNumber = 'Nomor NIK hanya boleh berisi angka.';
      else if (nikVal.length !== 16) allErrors.identityNumber = 'Nomor NIK harus 16 digit.';
    } else if (formData.identityType === 'NIM/NPM') {
      if (!nikVal) allErrors.identityNumber = 'Nomor NIM/NPM wajib diisi.';
    } else {
      if (!nikVal) allErrors.identityNumber = 'Nomor identitas wajib diisi.';
    }

    if (!formData.fullName.trim()) allErrors.fullName = 'Nama lengkap wajib diisi.';
    if (!formData.gender) allErrors.gender = 'Silakan pilih jenis kelamin.';
    if (!formData.university.trim()) allErrors.university = 'Asal universitas wajib diisi.';
    if (!formData.studyProgram.trim()) allErrors.studyProgram = 'Program studi wajib diisi.';

    const phoneVal = (formData.phoneNumber || '').trim();
    if (!phoneVal) allErrors.phoneNumber = 'Nomor HP wajib diisi.';
    else if (!/^[0-9]+$/.test(phoneVal)) allErrors.phoneNumber = 'Nomor HP hanya boleh berisi angka.';
    else if (phoneVal.length < 10 || phoneVal.length > 15) allErrors.phoneNumber = 'Masukkan nomor HP yang valid (10-15 digit).';

    if (!formData.divisionId) allErrors.divisionId = 'Silakan pilih divisi penempatan.';
    if (!formData.mentorName.trim()) allErrors.mentorName = 'Nama mentor wajib diisi.';
    if (!formData.startDate) allErrors.startDate = 'Tanggal Mulai wajib diisi.';
    if (!formData.endDate) allErrors.endDate = 'Tanggal Selesai wajib diisi.';
    else if (formData.startDate && formData.endDate < formData.startDate) {
      allErrors.endDate = 'Tanggal selesai tidak boleh sebelum tanggal mulai.';
    }

    setErrors(allErrors);
    setTouched({
      identityNumber: true,
      fullName: true,
      gender: true,
      university: true,
      studyProgram: true,
      phoneNumber: true,
      divisionId: true,
      mentorName: true,
      startDate: true,
      endDate: true,
    });

    return Object.keys(allErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      localStorage.setItem('registration_data', JSON.stringify(formData));
      navigate('/register/face-enrollment');
    }, 800);
  };

  return (
    <div className="w-full min-h-screen bg-white text-slate-800 font-sans flex justify-center select-none">
      <div className="w-full max-w-xl min-h-screen mx-auto flex flex-col justify-between p-4 sm:p-6 lg:p-8 box-border">
        {/* 1. HEADER (Top Left: PLN Logo | SIMAGANG) */}
        <header className="flex items-center space-x-3 w-full pt-1 pb-4">
          <img src="/images/logopln.png" alt="Logo PLN" className="h-8 sm:h-9 w-auto object-contain" />
          <span className="text-slate-300 font-light text-xl sm:text-2xl">|</span>
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#0B2545]">SIMAGANG</span>
        </header>

      {/* 2. STEPPER PROGRESS (Step 1: Registration Active) */}
      <div className="w-full max-w-md mx-auto py-4">
        <div className="flex items-center justify-between relative">
          {/* Connector Line 1-2 */}
          <div className="absolute top-4 left-10 right-1/2 h-0.5 bg-[#106386] z-0"></div>
          {/* Connector Line 2-3 */}
          <div className="absolute top-4 left-1/2 right-10 h-0.5 bg-slate-200 z-0"></div>

          {/* Step 1: Registration */}
          <div className="flex flex-col items-center z-10 space-y-1">
            <div className="w-8 h-8 rounded-full bg-[#106386] text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
              1
            </div>
            <span className="text-xs font-extrabold text-slate-900">Registration</span>
          </div>

          {/* Step 2: Face Enrollment */}
          <div className="flex flex-col items-center z-10 space-y-1">
            <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm">
              2
            </div>
            <span className="text-xs font-semibold text-slate-500">Face Enrollment</span>
          </div>

          {/* Step 3: Verified */}
          <div className="flex flex-col items-center z-10 space-y-1">
            <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm">
              3
            </div>
            <span className="text-xs font-semibold text-slate-500">Verified</span>
          </div>
        </div>
      </div>

      {/* 3. FORM CARD CONTAINER */}
      <main className="flex-1 max-w-xl w-full mx-auto my-4 space-y-6">
        <div className="bg-[#EBF1F5] rounded-3xl p-6 sm:p-8 shadow-2xs border border-slate-200/60 space-y-6 text-left">
          <div className="border-b border-slate-300/60 pb-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tracking-tight text-left">
              Daftar peserta magang
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* 1. IDENTITAS DIRI (Dropdown + Input in 1 Row) */}
            <div className="space-y-1.5 text-left">
              <label className="block text-left text-xs font-bold text-slate-700">
                Identitas Diri <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-1 relative">
                  <select
                    value={formData.identityType}
                    onChange={(e) => handleChange('identityType', e.target.value)}
                    className="w-full h-full px-3 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 text-xs sm:text-sm font-bold focus:ring-2 focus:ring-[#106386] focus:outline-none appearance-none pr-8 cursor-pointer shadow-2xs text-left"
                  >
                    <option value="KTP">KTP</option>
                    <option value="NIM/NPM">NIM/NPM</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="col-span-2">
                  <input
                    type="text"
                    value={formData.identityNumber}
                    onChange={(e) => handleChange('identityNumber', e.target.value)}
                    onBlur={() => handleBlur('identityNumber')}
                    maxLength={formData.identityType === 'KTP' ? 16 : 30}
                    placeholder={
                      formData.identityType === 'KTP' ? 'Masukkan nomor NIK' : 'Masukkan nomor NIM/NPM'
                    }
                    className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] text-left ${
                      errors.identityNumber ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                    }`}
                  />
                </div>
              </div>
              {errors.identityNumber && (
                <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                  <span>⚠️</span>
                  <span>{errors.identityNumber}</span>
                </p>
              )}
            </div>

            {/* 2 & 3. NAMA LENGKAP & JENIS KELAMIN */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Nama Lengkap */}
              <div className="space-y-1.5 text-left">
                <label className="block text-left text-xs font-bold text-slate-700">
                  Nama Lengkap <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  onBlur={() => handleBlur('fullName')}
                  placeholder="Masukkan nama lengkap"
                  className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] text-left ${
                    errors.fullName ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                    <span>⚠️</span>
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Jenis Kelamin */}
              <div className="space-y-1.5 text-left">
                <label className="block text-left text-xs font-bold text-slate-700">
                  Jenis Kelamin <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={formData.gender}
                    onChange={(e) => handleChange('gender', e.target.value)}
                    onBlur={() => handleBlur('gender')}
                    className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] appearance-none pr-10 cursor-pointer text-left ${
                      errors.gender ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                    }`}
                  >
                    <option value="" disabled>Pilih jenis kelamin</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {errors.gender && (
                  <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                    <span>⚠️</span>
                    <span>{errors.gender}</span>
                  </p>
                )}
              </div>
            </div>

            {/* 4. ASAL UNIVERSITAS */}
            <div className="space-y-1.5 text-left">
              <label className="block text-left text-xs font-bold text-slate-700">
                Asal Universitas <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.university}
                onChange={(e) => handleChange('university', e.target.value)}
                onBlur={() => handleBlur('university')}
                placeholder="Masukkan nama universitas"
                className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] text-left ${
                  errors.university ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                }`}
              />
              {errors.university && (
                <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                  <span>⚠️</span>
                  <span>{errors.university}</span>
                </p>
              )}
            </div>

            {/* 5. PROGRAM STUDI */}
            <div className="space-y-1.5 text-left">
              <label className="block text-left text-xs font-bold text-slate-700">
                Program Studi <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.studyProgram}
                onChange={(e) => handleChange('studyProgram', e.target.value)}
                onBlur={() => handleBlur('studyProgram')}
                placeholder="Masukkan program studi"
                className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] text-left ${
                  errors.studyProgram ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                }`}
              />
              {errors.studyProgram && (
                <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                  <span>⚠️</span>
                  <span>{errors.studyProgram}</span>
                </p>
              )}
            </div>

            {/* 6. NO HP */}
            <div className="space-y-1.5 text-left">
              <label className="block text-left text-xs font-bold text-slate-700">
                No HP <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                inputMode="tel"
                maxLength={15}
                value={formData.phoneNumber}
                onChange={(e) => handleChange('phoneNumber', e.target.value)}
                onBlur={() => handleBlur('phoneNumber')}
                placeholder="Masukkan nomor HP"
                className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] text-left ${
                  errors.phoneNumber ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                }`}
              />
              {errors.phoneNumber && (
                <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                  <span>⚠️</span>
                  <span>{errors.phoneNumber}</span>
                </p>
              )}
            </div>

            {/* 7. DIVISI PENEMPATAN */}
            <div className="space-y-1.5 text-left">
              <label className="block text-left text-xs font-bold text-slate-700">
                Divisi Penempatan <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.divisionId}
                  onChange={(e) => handleChange('divisionId', e.target.value)}
                  onBlur={() => handleBlur('divisionId')}
                  className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] appearance-none pr-10 cursor-pointer text-left ${
                    errors.divisionId ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                  }`}
                >
                  <option value="" disabled>Pilih divisi</option>
                  {mockDivisions.map((div) => (
                    <option key={div.id} value={div.id}>{div.name}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {errors.divisionId && (
                <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                  <span>⚠️</span>
                  <span>{errors.divisionId}</span>
                </p>
              )}
            </div>

            {/* 8. MENTOR (Manual Input Text) */}
            <div className="space-y-1.5 text-left">
              <label className="block text-left text-xs font-bold text-slate-700">
                Mentor <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.mentorName}
                onChange={(e) => handleChange('mentorName', e.target.value)}
                onBlur={() => handleBlur('mentorName')}
                placeholder="Masukkan nama mentor"
                className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] text-left ${
                  errors.mentorName ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                }`}
              />
              {errors.mentorName && (
                <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                  <span>⚠️</span>
                  <span>{errors.mentorName}</span>
                </p>
              )}
            </div>

            {/* 9 & 10. TANGGAL MULAI & TANGGAL SELESAI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Tanggal Mulai */}
              <div className="space-y-1.5 text-left">
                <label className="block text-left text-xs font-bold text-slate-700">
                  Tanggal Mulai <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleChange('startDate', e.target.value)}
                  onBlur={() => handleBlur('startDate')}
                  className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] cursor-pointer text-left ${
                    errors.startDate ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                  }`}
                />
                {errors.startDate && (
                  <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                    <span>⚠️</span>
                    <span>{errors.startDate}</span>
                  </p>
                )}
              </div>

              {/* Tanggal Selesai */}
              <div className="space-y-1.5 text-left">
                <label className="block text-left text-xs font-bold text-slate-700">
                  Tanggal Selesai <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  min={formData.startDate || undefined}
                  value={formData.endDate}
                  onChange={(e) => handleChange('endDate', e.target.value)}
                  onBlur={() => handleBlur('endDate')}
                  className={`w-full py-3 px-4 bg-white rounded-2xl text-slate-900 text-xs sm:text-sm font-medium border transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] cursor-pointer text-left ${
                    errors.endDate ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                  }`}
                />
                {errors.endDate && (
                  <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1 mt-1 text-left">
                    <span>⚠️</span>
                    <span>{errors.endDate}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-[#106386] hover:bg-[#0C4E6B] active:scale-[0.99] text-white font-extrabold rounded-2xl text-sm sm:text-base tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed focus:ring-2 focus:ring-[#106386] focus:outline-none"
              >
                {!isSubmitting ? (
                  <span>Lanjut Face Enrollment</span>
                ) : (
                  <span className="flex items-center space-x-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Memproses...</span>
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* 4. FOOTER */}
      <footer className="w-full text-center py-4 border-t border-slate-100 mt-6">
        <p className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-center space-x-1">
          <span>©</span>
          <span>Copyright PLN 2026 | Semua hak dilindungi</span>
        </p>
      </footer>
      </div>
    </div>
  );
}
