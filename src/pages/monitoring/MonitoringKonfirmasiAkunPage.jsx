import React, { useState, useEffect } from 'react';
import MonitoringSidebar from '../../components/layout/MonitoringSidebar';
import MonitoringHeader from '../../components/layout/MonitoringHeader';
import SubmissionCard from '../../components/admin/SubmissionCard';
import FileReviewPanel from '../../components/admin/FileReviewPanel';
import Pagination from '../../components/admin/Pagination';
import { monitoringService } from '../../services/monitoringService';

export default function MonitoringKonfirmasiAkunPage() {
  const [searchVal, setSearchVal] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [confirmationsList, setConfirmationsList] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    monitoringService.getAccountConfirmations(searchVal).then((res) => {
      if (res && res.success) {
        const list = Array.isArray(res.confirmations) ? res.confirmations : [];
        setConfirmationsList(list);
        if (list.length > 0 && !selectedId) {
          setSelectedId(list[0].id);
        }
      }
    });
  }, [searchVal]);

  const activeItem = confirmationsList.find((i) => i.id === selectedId) || confirmationsList[0] || null;

  return (
    <div className="flex h-screen bg-[#EBF1F5] font-sans antialiased overflow-hidden select-none">
      <MonitoringSidebar />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <MonitoringHeader searchVal={searchVal} setSearchVal={setSearchVal} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header Title */}
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Data Konfirmasi Pengajuan</h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">
              Pemantauan daftar pengajuan akun dan dokumen mahasiswa/siswa magang.
            </p>
          </div>

          {/* 2-Column Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column (5 Cols): Card List */}
            <div className="lg:col-span-5 space-y-4">
              {confirmationsList.length === 0 ? (
                <div className="p-8 bg-white rounded-3xl text-center text-xs font-bold text-slate-400">
                  Tidak ada data tersedia.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {confirmationsList.map((item) => (
                    <SubmissionCard
                      key={item.id}
                      item={item}
                      isSelected={item.id === (activeItem?.id || selectedId)}
                      onClick={() => setSelectedId(item.id)}
                    />
                  ))}
                </div>
              )}

              {/* Pagination */}
              <div className="pt-2">
                <Pagination currentPage={currentPage} lastPage={1} onPageChange={setCurrentPage} />
              </div>
            </div>

            {/* Right Column (7 Cols): Read-Only File Review Panel */}
            <div className="lg:col-span-7">
              {activeItem ? (
                <FileReviewPanel
                  item={activeItem}
                  isMonitoringMode={true} // Hides Validate, Reject & Delete buttons
                />
              ) : (
                <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center text-xs font-bold text-slate-400">
                  Tidak ada data tersedia.
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
