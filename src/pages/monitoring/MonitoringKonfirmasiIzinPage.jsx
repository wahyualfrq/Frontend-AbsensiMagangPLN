import React, { useState } from 'react';
import MonitoringSidebar from '../../components/layout/MonitoringSidebar';
import MonitoringHeader from '../../components/layout/MonitoringHeader';
import Pagination from '../../components/admin/Pagination';
import { monitoringDummy } from '../../data/monitoringDummy';

export default function MonitoringKonfirmasiIzinPage() {
  const [searchVal, setSearchVal] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Consume dummyKonfirmasiIzin directly
  const dataList = monitoringDummy.dummyKonfirmasiIzin || [];

  const filtered = dataList.filter((item) => {
    if (statusFilter !== 'all') {
      const itemStatus = (item.status || '').toLowerCase();
      if (statusFilter === 'pending' && itemStatus !== 'menunggu' && itemStatus !== 'pending') return false;
      if (statusFilter === 'approved' && itemStatus !== 'disetujui' && itemStatus !== 'approved') return false;
      if (statusFilter === 'rejected' && itemStatus !== 'ditolak' && itemStatus !== 'rejected') return false;
    }
    if (searchVal) {
      const term = searchVal.toLowerCase();
      return (
        (item.nama || '').toLowerCase().includes(term) ||
        (item.universitas || '').toLowerCase().includes(term) ||
        (item.prodi || '').toLowerCase().includes(term) ||
        (item.jenis || '').toLowerCase().includes(term)
      );
    }
    return true;
  });

  return (
    <div className="flex h-screen bg-[#EBF1F5] font-sans antialiased overflow-hidden select-none">
      <MonitoringSidebar />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <MonitoringHeader searchVal={searchVal} setSearchVal={setSearchVal} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header Title Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Konfirmasi Izin / Pengajuan</h1>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">
                Daftar pengajuan izin dan sakit peserta magang.
              </p>
            </div>

            {/* Filter Controls */}
            <div className="flex items-center space-x-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2.5 bg-white border border-slate-300/90 rounded-2xl text-xs font-extrabold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] shadow-2xs cursor-pointer"
              >
                <option value="all">Semua Status</option>
                <option value="pending">Menunggu</option>
                <option value="approved">Disetujui</option>
                <option value="rejected">Ditolak</option>
              </select>
            </div>
          </div>

          {/* Card Layout Grid (Clean Cards - NO Admin Table) */}
          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs space-y-2">
              <span className="text-3xl block">📋</span>
              <p className="text-sm font-extrabold text-slate-800">Belum ada pengajuan izin</p>
              <p className="text-xs text-slate-500 font-medium">Tidak ada data pengajuan yang sesuai dengan kriteria filter saat ini.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedRequest(item)}
                  className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4 group"
                >
                  {/* Participant Header Card */}
                  <div className="flex items-start space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#EBF8FF] text-[#00A2E9] flex items-center justify-center font-bold text-lg shrink-0 group-hover:scale-105 transition-transform">
                      👤
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-black text-slate-900 truncate group-hover:text-[#00A2E9] transition-colors">
                        {item.nama}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 truncate">
                        {item.universitas} - {item.prodi}
                      </p>
                    </div>
                  </div>

                  {/* Submission Info Badges */}
                  <div className="bg-slate-50 rounded-2xl p-3.5 space-y-2 border border-slate-100 text-xs font-semibold text-slate-700">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-bold">Jenis Pengajuan</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[11px] font-extrabold">
                        {item.jenis}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-bold">Tanggal Pengajuan</span>
                      <span className="font-extrabold text-slate-800">{item.tanggal}</span>
                    </div>

                    <div className="flex justify-between items-center pt-1 border-t border-slate-200/60">
                      <span className="text-slate-400 font-bold">Status</span>
                      <span
                        className={`px-3 py-0.5 rounded-full text-[11px] font-extrabold ${
                          item.status === 'Disetujui' || item.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : item.status === 'Ditolak' || item.status === 'rejected'
                            ? 'bg-rose-100 text-rose-800 border border-rose-200'
                            : 'bg-amber-100 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer Click Hint */}
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pt-1">
                    <span>Klik untuk lihat detail</span>
                    <span className="text-[#00A2E9] group-hover:translate-x-1 transition-transform"> Detail →</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="pt-2 flex justify-center">
            <Pagination currentPage={currentPage} lastPage={1} onPageChange={setCurrentPage} />
          </div>

          {/* Read-Only Leave Request Detail Modal */}
          {selectedRequest && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl space-y-5 border border-slate-200 animate-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-base font-extrabold text-slate-900">Detail Pengajuan Izin</h3>
                  <button
                    type="button"
                    onClick={() => setSelectedRequest(null)}
                    className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-xs font-bold transition cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="text-center space-y-1">
                  <div className="w-16 h-16 rounded-full bg-[#EBF8FF] text-[#00A2E9] flex items-center justify-center text-2xl mx-auto font-bold border-2 border-[#00A2E9]/30 shadow-2xs">
                    👤
                  </div>
                  <h4 className="text-base font-extrabold text-slate-900 pt-1">{selectedRequest.nama}</h4>
                  <p className="text-xs font-semibold text-slate-500">
                    {selectedRequest.universitas} - {selectedRequest.prodi}
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-2.5 text-xs font-semibold text-slate-700">
                  <div className="flex justify-between py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Jenis Pengajuan</span>
                    <span className="font-extrabold text-purple-800">{selectedRequest.jenis}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Tanggal Pengajuan</span>
                    <span className="font-bold text-slate-900">{selectedRequest.tanggal}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Status</span>
                    <span
                      className={`font-extrabold ${
                        selectedRequest.status === 'Disetujui'
                          ? 'text-emerald-600'
                          : selectedRequest.status === 'Ditolak'
                          ? 'text-rose-600'
                          : 'text-amber-600'
                      }`}
                    >
                      {selectedRequest.status}
                    </span>
                  </div>
                  <div className="py-1">
                    <span className="text-slate-500 block mb-1">Alasan Pengajuan:</span>
                    <p className="p-3 bg-white rounded-xl border border-slate-200 text-slate-800 font-medium leading-relaxed">
                      {selectedRequest.alasan || '-'}
                    </p>
                  </div>
                  {selectedRequest.lampiran && (
                    <div className="py-1 flex items-center justify-between bg-purple-50 p-2.5 rounded-xl border border-purple-200">
                      <span className="text-xs font-bold text-purple-900">📎 {selectedRequest.lampiran}</span>
                      <span className="text-[10px] font-extrabold text-purple-700">Lampiran Terlampir</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
