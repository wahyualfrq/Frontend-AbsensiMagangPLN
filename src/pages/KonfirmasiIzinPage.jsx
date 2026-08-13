import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';

export default function KonfirmasiIzinPage() {
  const [searchVal, setSearchVal] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [adminNote, setAdminNote] = useState('');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const initialItems = [
    {
      id: 1,
      name: 'Wasilah Maulia',
      university: 'Universitas Multi Data Palembang',
      division: 'Perencanaan',
      type: 'Sakit',
      reason: 'Demam tinggi dan memerlukan istirahat total sesuai surat keterangan dokter.',
      date_formatted: '14 Agustus 2026',
      date: '2026-08-14',
      status: 'pending',
      attachment_path: null,
      photo: null,
    },
    {
      id: 2,
      name: 'Putri Fathonah',
      university: 'Universitas Sriwijaya',
      division: 'Humas',
      type: 'Izin',
      reason: 'Mengikuti ujian tengah semester di kampus.',
      date_formatted: '15 Agustus 2026',
      date: '2026-08-15',
      status: 'approved',
      attachment_path: null,
      photo: null,
    },
  ];

  const [items, setItems] = useState(initialItems);

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 4000);
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      !searchVal ||
      item.name.toLowerCase().includes(searchVal.toLowerCase()) ||
      item.university.toLowerCase().includes(searchVal.toLowerCase());

    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesDate = !dateFilter || item.date === dateFilter;

    return matchesSearch && matchesStatus && matchesDate;
  });

  const openDrawer = (item) => {
    setSelectedItem(item);
    setAdminNote('');
    setZoomLevel(100);
    setDrawerOpen(true);
  };

  const handleDecision = (action) => {
    if (!selectedItem) return;
    const newStatus = action === 'approve' ? 'approved' : 'rejected';

    setItems(items.map((i) => (i.id === selectedItem.id ? { ...i, status: newStatus } : i)));
    showToast(action === 'approve' ? '✔ Pengajuan berhasil diterima.' : '✖ Pengajuan berhasil ditolak.');
    setDrawerOpen(false);
  };

  return (
    <AppLayout searchVal={searchVal} setSearchVal={setSearchVal}>
      <div className="space-y-6 font-sans">
        {/* Toast */}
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

        {/* Header Title */}
        <div className="space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Data Konfirmasi Pengajuan</h1>

          {/* Control Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Cari peserta..."
                className="w-full py-2.5 pl-11 pr-4 bg-slate-200/90 border border-slate-300/80 rounded-2xl text-xs text-slate-800 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs"
              />
            </div>

            <div className="relative w-full md:w-44">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-2.5 pl-4 pr-10 bg-slate-200/90 border border-slate-300/80 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs appearance-none cursor-pointer"
              >
                <option value="all">Semua status</option>
                <option value="pending">Menunggu</option>
                <option value="approved">Disetujui</option>
                <option value="rejected">Ditolak</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <div className="relative w-full md:w-44">
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full py-2.5 px-4 bg-slate-200/90 border border-slate-300/80 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs cursor-pointer"
              />
            </div>

            {(searchVal || statusFilter !== 'all' || dateFilter) && (
              <button
                type="button"
                onClick={() => {
                  setSearchVal('');
                  setStatusFilter('all');
                  setDateFilter('');
                }}
                className="px-3.5 py-2.5 rounded-2xl bg-slate-200 text-slate-700 hover:bg-slate-300 text-xs font-bold transition flex items-center justify-center shrink-0 cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {/* Cards Grid */}
        <div>
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => openDrawer(item)}
                  className={`bg-[#D9DDE2]/90 border border-slate-300/80 rounded-3xl p-5 shadow-2xs transition-all duration-200 cursor-pointer relative space-y-4 flex flex-col justify-between ${
                    selectedItem?.id === item.id ? 'ring-2 ring-pln-blue shadow-md' : 'hover:-translate-y-1 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-slate-300 border border-slate-400/60 flex items-center justify-center text-slate-700 shrink-0 overflow-hidden">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    </div>

                    <div>
                      {item.status === 'pending' && (
                        <span className="px-3.5 py-1 text-[11px] font-bold text-[#9C6ADE] bg-[#F3E8FF] rounded-full inline-block">
                          Menunggu
                        </span>
                      )}
                      {item.status === 'approved' && (
                        <span className="px-3.5 py-1 text-[11px] font-bold text-[#276749] bg-[#C6F6D5] rounded-full inline-block">
                          Disetujui
                        </span>
                      )}
                      {item.status === 'rejected' && (
                        <span className="px-3.5 py-1 text-[11px] font-bold text-[#9B2C2C] bg-[#FED7D7] rounded-full inline-block">
                          Ditolak
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 leading-tight">{item.name}</h3>
                      <p className="text-xs text-slate-600 font-medium">{item.university} - {item.division}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-300/50 space-y-1">
                      <span className="text-xs font-extrabold text-slate-800 block">{item.type}</span>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{item.reason}</p>
                    </div>
                  </div>

                  <div className="pt-1 text-[11px] font-semibold text-slate-500">{item.date_formatted}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200/90 rounded-3xl p-12 text-center space-y-4 shadow-xs">
              <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 mx-auto">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">Belum ada pengajuan.</h3>
                <p class="text-xs text-slate-500 max-w-sm mx-auto">Pengajuan izin maupun sakit akan muncul di sini.</p>
              </div>
            </div>
          )}
        </div>

        {/* Drawer */}
        {drawerOpen && selectedItem && (
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex justify-end"
            onClick={() => setDrawerOpen(false)}
          >
            <div
              className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between p-6 sm:p-7 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">File Review</h2>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="bg-slate-100/90 border border-slate-200/80 rounded-3xl p-5 text-center space-y-3">
                    <div className="w-20 h-20 rounded-full bg-slate-200 border-2 border-slate-300 flex items-center justify-center text-slate-700 mx-auto overflow-hidden shadow-xs">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 leading-tight">{selectedItem.name}</h3>
                      <p className="text-xs text-slate-600 font-semibold mt-0.5">{selectedItem.university} - {selectedItem.division}</p>
                    </div>

                    <div>
                      {selectedItem.status === 'pending' && (
                        <span className="px-4 py-1 text-xs font-bold text-[#9C6ADE] bg-[#F3E8FF] rounded-full inline-block">
                          Menunggu
                        </span>
                      )}
                      {selectedItem.status === 'approved' && (
                        <span className="px-4 py-1 text-xs font-bold text-[#276749] bg-[#C6F6D5] rounded-full inline-block">
                          Disetujui
                        </span>
                      )}
                      {selectedItem.status === 'rejected' && (
                        <span className="px-4 py-1 text-xs font-bold text-[#9B2C2C] bg-[#FED7D7] rounded-full inline-block">
                          Ditolak
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-1">
                    <span className="text-sm font-extrabold text-slate-900">{selectedItem.type}</span>
                    <span className="text-xs font-semibold text-slate-500">{selectedItem.date_formatted}</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Alasan</label>
                    <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                      {selectedItem.reason}
                    </p>
                  </div>

                  {/* File Review Previewer Area */}
                  <div className="space-y-2">
                    <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider">FILE REVIEW</label>
                    <div className="bg-white border border-slate-300 rounded-2xl overflow-hidden shadow-2xs flex flex-col justify-between" style={{ height: '300px' }}>
                      <div className="flex-1 overflow-auto bg-slate-100/50 p-4 flex items-center justify-center text-center">
                        <p className="text-xs font-bold text-slate-400">Peserta tidak mengunggah file lampiran.</p>
                      </div>
                    </div>
                  </div>

                  {/* Catatan Admin Textarea */}
                  <div className="space-y-1.5 pt-1">
                    <label className="block text-xs font-bold text-slate-700">Catatan admin (Opsional)</label>
                    <textarea
                      value={adminNote}
                      onChange={(e) => setAdminNote(e.target.value)}
                      rows={3}
                      placeholder="Tuliskan catatan untuk peserta..."
                      className="w-full p-3.5 bg-slate-100/90 border border-slate-200/80 rounded-2xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-slate-100 flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => handleDecision('approve')}
                  className="flex-1 py-3.5 px-4 bg-[#38A169] hover:bg-emerald-600 text-white font-extrabold rounded-2xl text-xs tracking-wider shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>TERIMA</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDecision('reject')}
                  className="flex-1 py-3.5 px-4 bg-[#E53E3E] hover:bg-rose-600 text-white font-extrabold rounded-2xl text-xs tracking-wider shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>TOLAK</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
