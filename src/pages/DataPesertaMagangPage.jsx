import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';

export default function DataPesertaMagangPage() {
  const [searchVal, setSearchVal] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    id: '',
    nik: '',
    name: '',
    gender: 'Laki-laki',
    phone: '',
    university_name: '',
    division_name: '',
    mentor_name: '',
    status: 'active',
    start_date: '',
    end_date: '',
  });

  const initialParticipants = [
    {
      id: 1,
      nik: '1234567891234',
      name: 'Wasilah Maulia',
      gender: 'Perempuan',
      phone: '0812-7890-2234',
      university: 'Universitas Multi Data Palembang',
      division: 'Perencanaan',
      mentor_name: 'Ismail',
      location: 'UID 2JB',
      progress: 30,
      status: 'active',
      start_date: '2026-06-29',
      end_date: '2026-08-30',
      date_range: '29 Juni - 30 Agustus 2026',
    },
    {
      id: 2,
      nik: '1234567891235',
      name: 'Wahyudi Alfurqon',
      gender: 'Laki-laki',
      phone: '0812-7890-2235',
      university: 'Politeknik Negeri Sriwijaya',
      division: 'IT',
      mentor_name: 'Budi',
      location: 'UID 2JB',
      progress: 45,
      status: 'active',
      start_date: '2026-06-29',
      end_date: '2026-08-30',
      date_range: '29 Juni - 30 Agustus 2026',
    },
    {
      id: 3,
      nik: '1234567891236',
      name: 'Upin Sarifuddin',
      gender: 'Laki-laki',
      phone: '0812-7890-2236',
      university: 'Universitas Malaysia',
      division: 'Humas',
      mentor_name: 'Andi',
      location: 'UID 2JB',
      progress: 10,
      status: 'active',
      start_date: '2026-06-29',
      end_date: '2026-08-30',
      date_range: '29 Juni - 30 Agustus 2026',
    },
    {
      id: 4,
      nik: '1234567891237',
      name: 'Putri Fathonah',
      gender: 'Perempuan',
      phone: '0812-7890-2237',
      university: 'Universitas Sriwijaya',
      division: 'Humas',
      mentor_name: 'Dewi',
      location: 'UID 2JB',
      progress: 65,
      status: 'active',
      start_date: '2026-06-29',
      end_date: '2026-08-30',
      date_range: '29 Juni - 30 Agustus 2026',
    },
    {
      id: 5,
      nik: '1234567891238',
      name: 'Fizi Ramadhan',
      gender: 'Laki-laki',
      phone: '0812-7890-2238',
      university: 'Universitas Multi Data Palembang',
      division: 'Distribusi',
      mentor_name: 'Rahmat',
      location: 'UID 2JB',
      progress: 100,
      status: 'finished',
      start_date: '2026-06-29',
      end_date: '2026-08-30',
      date_range: '29 Juni - 30 Agustus 2026',
    },
  ];

  const [participants, setParticipants] = useState(initialParticipants);

  const totalCount = participants.length;
  const activeCount = participants.filter((p) => p.status === 'active').length;
  const finishedCount = participants.filter((p) => p.status === 'finished').length;

  const filteredParticipants = participants.filter((p) => {
    const matchesSearch =
      !searchVal ||
      p.name.toLowerCase().includes(searchVal.toLowerCase()) ||
      p.university.toLowerCase().includes(searchVal.toLowerCase()) ||
      p.division.toLowerCase().includes(searchVal.toLowerCase());

    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesDivision = divisionFilter === 'all' || p.division === divisionFilter;

    return matchesSearch && matchesStatus && matchesDivision;
  });

  const openDetail = (p) => {
    setSelectedDetail(p);
    setDetailModalOpen(true);
  };

  const openEdit = (p, e) => {
    e.stopPropagation();
    setEditForm({
      id: p.id,
      nik: p.nik,
      name: p.name,
      gender: p.gender,
      phone: p.phone,
      university_name: p.university,
      division_name: p.division,
      mentor_name: p.mentor_name,
      status: p.status,
      start_date: p.start_date,
      end_date: p.end_date,
    });
    setEditModalOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setParticipants(
      participants.map((p) =>
        p.id === editForm.id
          ? {
              ...p,
              name: editForm.name,
              gender: editForm.gender,
              phone: editForm.phone,
              university: editForm.university_name,
              division: editForm.division_name,
              mentor_name: editForm.mentor_name,
              status: editForm.status,
            }
          : p
      )
    );
    setEditModalOpen(false);
  };

  return (
    <AppLayout searchVal={searchVal} setSearchVal={setSearchVal}>
      <div className="space-y-6 font-sans">
        {/* 1. PAGE TITLE & 3 SUMMARY CARDS */}
        <div className="space-y-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Data Peserta Magang</h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <div className="bg-[#CDD1D6] border border-slate-300/80 rounded-2xl p-5 shadow-2xs space-y-1">
              <span className="text-xs font-bold text-slate-700 block">Total Peserta</span>
              <span className="text-3xl font-extrabold text-slate-900 block leading-none">{totalCount}</span>
            </div>
            <div className="bg-[#CDD1D6] border border-slate-300/80 rounded-2xl p-5 shadow-2xs space-y-1">
              <span className="text-xs font-bold text-slate-700 block">Aktif</span>
              <span className="text-3xl font-extrabold text-slate-900 block leading-none">{activeCount}</span>
            </div>
            <div className="bg-[#CDD1D6] border border-slate-300/80 rounded-2xl p-5 shadow-2xs space-y-1">
              <span className="text-xs font-bold text-slate-700 block">Selesai</span>
              <span className="text-3xl font-extrabold text-slate-900 block leading-none">{finishedCount}</span>
            </div>
          </div>

          {/* 2. CONTROL BAR */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Search ..."
                className="w-full py-2.5 pl-10 pr-4 bg-slate-200/90 border border-slate-300/80 rounded-2xl text-xs font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs"
              />
            </div>

            <div className="relative w-full sm:w-44">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-2.5 pl-4 pr-10 bg-white border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs appearance-none cursor-pointer"
              >
                <option value="all">Semua status</option>
                <option value="active">Aktif</option>
                <option value="finished">Selesai</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <div className="relative w-full sm:w-48">
              <select
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
                className="w-full py-2.5 pl-4 pr-10 bg-white border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs appearance-none cursor-pointer"
              >
                <option value="all">Semua divisi</option>
                <option value="Perencanaan">Perencanaan</option>
                <option value="IT">IT</option>
                <option value="Humas">Humas</option>
                <option value="Distribusi">Distribusi</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {(searchVal || statusFilter !== 'all' || divisionFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchVal('');
                  setStatusFilter('all');
                  setDivisionFilter('all');
                }}
                className="px-4 py-2.5 rounded-2xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-extrabold text-xs transition flex items-center justify-center shrink-0 cursor-pointer shadow-2xs"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* 3. PARTICIPANT CARDS LIST */}
        <div className="space-y-3.5">
          {filteredParticipants.length > 0 ? (
            filteredParticipants.map((p) => (
              <div
                key={p.id}
                onClick={() => openDetail(p)}
                className="bg-white border border-slate-300/80 rounded-3xl p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-200 border-2 border-slate-300 shrink-0 flex items-center justify-center text-slate-700 overflow-hidden shadow-2xs">
                    <svg className="w-7 h-7 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>

                  <div className="space-y-0.5">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug hover:text-pln-blue transition">{p.name}</h3>
                    <p className="text-xs font-bold text-slate-600">
                      {p.university} <span className="font-black text-slate-800 mx-1">•</span> <span className="font-extrabold text-slate-900">{p.division}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 sm:space-x-6 justify-between sm:justify-end shrink-0" onClick={(e) => e.stopPropagation()}>
                  <div className="space-y-1 text-right">
                    <span className="text-[11px] font-extrabold text-slate-800 block leading-tight">{p.progress}%</span>
                    <div className="w-36 sm:w-44 bg-slate-200 h-2 rounded-full overflow-hidden border border-slate-300/60 shadow-inner">
                      <div className="bg-slate-600 h-full rounded-full transition-all duration-300" style={{ width: `${p.progress}%` }}></div>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 block leading-tight pt-0.5">{p.date_range}</span>
                  </div>

                  <div>
                    {p.status === 'finished' ? (
                      <span className="inline-flex items-center px-3.5 py-1 text-xs font-extrabold rounded-full bg-[#E0E7FF] text-[#4338CA] border border-[#C7D2FE]">
                        Selesai
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3.5 py-1 text-xs font-extrabold rounded-full bg-[#E6F4EA] text-[#16A34A] border border-[#BBF7D0]">
                        Aktif
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={(e) => openEdit(p, e)}
                      className="p-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:text-[#00A2E9] hover:border-[#00A2E9] transition shadow-2xs flex items-center justify-center cursor-pointer"
                      title="Edit Peserta"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3 shadow-2xs">
              <h3 className="text-base font-extrabold text-slate-900">Peserta tidak ditemukan</h3>
              <p className="text-xs text-slate-500 font-medium">Ubah kata pencarian atau filter yang Anda gunakan.</p>
            </div>
          )}
        </div>

        {/* 4. DETAIL MODAL (WIREFRAME GAMBAR 2) */}
        {detailModalOpen && selectedDetail && (
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setDetailModalOpen(false)}
          >
            <div
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 relative border border-slate-100 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4 sm:space-x-5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-200 border-2 border-slate-900 flex items-center justify-center text-slate-900 shrink-0 overflow-hidden shadow-2xs">
                    <svg className="w-10 h-10 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">{selectedDetail.name}</h2>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500">{selectedDetail.university}</p>
                    <div>
                      <span className="inline-block px-3.5 py-0.5 text-[11px] font-extrabold rounded-full bg-[#708090] text-white shadow-2xs">
                        UID {selectedDetail.location || '2JB'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setDetailModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-slate-900 text-slate-900 flex items-center justify-center font-bold hover:bg-slate-100 transition cursor-pointer shrink-0"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Progress Bar inside modal */}
              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-400">Proses magang</span>
                  <span className="font-extrabold text-slate-900">{selectedDetail.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden border border-slate-300/60">
                  <div className="bg-slate-600 h-full rounded-full transition-all duration-300" style={{ width: `${selectedDetail.progress}%` }}></div>
                </div>
              </div>

              {/* Data Pribadi Section */}
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">DATA PRIBADI</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 text-xs">
                  <div className="space-y-4">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">NIK</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedDetail.nik}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">NAMA LENGKAP</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedDetail.name}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">JENIS KELAMIN</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedDetail.gender}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">NO HANDPHONE</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedDetail.phone}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">ASAL UNIVERSITAS</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedDetail.university}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">MENTOR</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedDetail.mentor_name}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">DIVISI PENEMPATAN</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedDetail.division}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">DURASI MAGANG</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedDetail.date_range}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. EDIT MODAL */}
        {editModalOpen && (
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setEditModalOpen(false)}
          >
            <div
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 relative border border-slate-100 max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Edit Data Peserta Magang</h2>
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-full transition cursor-pointer"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleEditSubmit} className="space-y-5">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-600">NIK</label>
                  <input
                    type="text"
                    value={editForm.nik}
                    readOnly
                    className="w-full px-4 py-2.5 bg-slate-200/90 border border-slate-300 rounded-2xl text-xs font-bold text-slate-500 cursor-not-allowed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Nama Lengkap</label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 bg-slate-200/90 border border-slate-300 rounded-2xl text-xs font-bold text-slate-900 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Jenis Kelamin</label>
                    <select
                      value={editForm.gender}
                      onChange={(e) => setEditForm({ ...editForm, gender: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-200/90 border border-slate-300 rounded-2xl text-xs font-bold text-slate-900"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">No Handphone</label>
                    <input
                      type="text"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 bg-slate-200/90 border border-slate-300 rounded-2xl text-xs font-bold text-slate-900 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Mentor</label>
                    <input
                      type="text"
                      value={editForm.mentor_name}
                      onChange={(e) => setEditForm({ ...editForm, mentor_name: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 bg-slate-200/90 border border-slate-300 rounded-2xl text-xs font-bold text-slate-900 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end space-x-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(false)}
                    className="px-6 py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs transition cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl bg-slate-300 hover:bg-slate-400 text-slate-900 font-extrabold text-xs transition cursor-pointer"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
