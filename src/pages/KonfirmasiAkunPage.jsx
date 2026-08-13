import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';

export default function KonfirmasiAkunPage() {
  const [searchVal, setSearchVal] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 4000);
  };

  const initialParticipants = [
    { id: 1, name: 'Wasilah Maulia', university: 'Universitas Multi Data Palembang', study_program: 'Sistem Informasi', status: 'pending' },
    { id: 2, name: 'Putri Fathonah', university: 'Universitas Sriwijaya', study_program: 'HI', status: 'verified' },
    { id: 3, name: 'Wahyudi Alfurqon', university: 'Politeknik Negeri Sriwijaya', study_program: 'Teknik', status: 'rejected' },
  ];

  const [participants, setParticipants] = useState(initialParticipants);

  const validatedCount = participants.filter((p) => p.status === 'verified' || p.status === 'active').length;
  const pendingCount = participants.filter((p) => p.status === 'pending').length;
  const rejectedCount = participants.filter((p) => p.status === 'rejected').length;

  const filteredParticipants = participants.filter((p) => {
    const matchesSearch =
      !searchVal ||
      p.name.toLowerCase().includes(searchVal.toLowerCase()) ||
      p.university.toLowerCase().includes(searchVal.toLowerCase()) ||
      p.study_program.toLowerCase().includes(searchVal.toLowerCase());

    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = () => {
    if (selectedItem) {
      setParticipants(participants.filter((p) => p.id !== selectedItem.id));
      showToast(`Data ${selectedItem.name} berhasil dihapus.`);
      setDeleteModalOpen(false);
      setSelectedItem(null);
    }
  };

  return (
    <AppLayout searchVal={searchVal} setSearchVal={setSearchVal}>
      <div className="space-y-6 font-sans">
        {/* Toast Notification */}
        {toastVisible && (
          <div className="fixed top-6 right-6 z-50 bg-white border border-slate-200 rounded-2xl shadow-xl px-5 py-3.5 flex items-center space-x-3 transition-all duration-300">
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-xs font-bold text-slate-800">{toastMessage}</span>
          </div>
        )}

        {/* 1. PAGE TITLE & 3 STATISTIC CARDS */}
        <div className="space-y-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Data Konfirmasi Akun</h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {/* Card 1: Divalidasi */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-black shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-600 block">Divalidasi</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 block leading-none">{validatedCount}</span>
              </div>
            </div>

            {/* Card 2: Menunggu Validasi */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-black shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-600 block">Menunggu Validasi</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 block leading-none">{pendingCount}</span>
              </div>
            </div>

            {/* Card 3: Ditolak */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-black shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-600 block">Ditolak</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 block leading-none">{rejectedCount}</span>
              </div>
            </div>
          </div>

          {/* 2. CONTROL BAR BELOW CARDS */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative w-full sm:w-72">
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
                className="w-full py-2.5 pl-10 pr-4 bg-white border border-slate-300/80 rounded-2xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs"
              />
            </div>

            <div className="relative w-full sm:w-52">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-2.5 pl-4 pr-10 bg-white border border-slate-300/80 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs appearance-none cursor-pointer"
              >
                <option value="all">Semua status</option>
                <option value="pending">Menunggu Validasi</option>
                <option value="verified">Divalidasi</option>
                <option value="rejected">Ditolak</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {(searchVal || statusFilter !== 'all') && (
              <button
                onClick={() => {
                  setSearchVal('');
                  setStatusFilter('all');
                }}
                className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-2xl transition text-center shrink-0 cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {/* 3. TABLE CONTAINER CARD */}
        <div className="bg-[#CDD1D6] border border-slate-300/60 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-800 border-collapse">
              <thead>
                <tr className="text-xs font-extrabold text-slate-900 border-b border-slate-400/50 pb-2">
                  <th className="py-3.5 px-3 w-64">Peserta</th>
                  <th className="py-3.5 px-3 w-64">Universitas</th>
                  <th className="py-3.5 px-3 w-52">Prodi</th>
                  <th className="py-3.5 px-3 w-40">Status</th>
                  <th className="py-3.5 px-3 text-right w-24">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400/30 text-xs font-semibold">
                {filteredParticipants.length > 0 ? (
                  filteredParticipants.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-300/40 transition-colors duration-150">
                      <td className="py-3.5 px-3 font-bold text-slate-900 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-slate-300 border border-slate-400 flex items-center justify-center text-slate-700 shrink-0 overflow-hidden shadow-2xs">
                            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <span className="truncate max-w-[180px]">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-slate-800 font-semibold whitespace-nowrap">{p.university}</td>
                      <td className="py-3.5 px-3 text-slate-800 font-semibold whitespace-nowrap">{p.study_program}</td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {p.status === 'pending' && (
                          <span className="inline-flex items-center px-3.5 py-1 text-xs font-bold rounded-full bg-[#FEFCBF] text-[#744210]">
                            Belum divalidasi
                          </span>
                        )}
                        {(p.status === 'verified' || p.status === 'active') && (
                          <span className="inline-flex items-center px-3.5 py-1 text-xs font-bold rounded-full bg-[#C6F6D5] text-[#22543D]">
                            Divalidasi
                          </span>
                        )}
                        {p.status === 'rejected' && (
                          <span className="inline-flex items-center px-3.5 py-1 text-xs font-bold rounded-full bg-[#FED7D7] text-[#742A2A]">
                            Ditolak
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            type="button"
                            onClick={() => showToast(`Fitur Edit untuk ${p.name}`)}
                            className="p-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:text-[#00A2E9] hover:border-[#00A2E9] transition shadow-2xs cursor-pointer flex items-center justify-center"
                            title="Edit Data Peserta"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedItem(p);
                              setDeleteModalOpen(true);
                            }}
                            className="p-2 rounded-xl bg-white border border-slate-300 text-rose-600 hover:bg-rose-50 hover:border-rose-400 transition shadow-2xs cursor-pointer flex items-center justify-center"
                            title="Hapus Peserta"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-slate-600 font-medium">
                      <div className="flex flex-col items-center justify-center space-y-2">
                        <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span className="text-xs sm:text-sm font-bold text-slate-800">Belum ada peserta yang melakukan registrasi.</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* DELETE MODAL */}
        {deleteModalOpen && selectedItem && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center space-y-6 border border-slate-100">
              <div className="space-y-2">
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Hapus Data Konfirmasi Pengajuan Akun?</h2>
                <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                  Data <span className="font-bold text-slate-800">{selectedItem.name}</span> akan dihapus permanen.
                </p>
              </div>

              <div className="flex items-center justify-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(false)}
                  className="px-6 py-2.5 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-300 transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-6 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition cursor-pointer shadow-sm"
                >
                  Ya, Hapus
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
