import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Pagination from '../components/admin/Pagination';
import SubmissionCard from '../components/admin/SubmissionCard';
import FileReviewPanel from '../components/admin/FileReviewPanel';
import ValidationConfirmationModal from '../components/admin/ValidationConfirmationModal';
import RejectionConfirmationModal from '../components/admin/RejectionConfirmationModal';
import AccountConfirmationDeleteModal from '../components/admin/AccountConfirmationDeleteModal';
import { useAccountConfirmations } from '../hooks/useAccountConfirmations';
import { accountConfirmationService } from '../services/accountConfirmationService';

export default function KonfirmasiAkunPage() {
  const {
    searchVal,
    setSearchVal,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    loading,
    error,
    participantsData,
    lastPage,
    deleteModalOpen,
    selectedItem,
    isDeleting,
    closeDeleteModal,
    confirmDelete,
    toastMessage,
    toastVisible,
    refetch,
  } = useAccountConfirmations();

  // Selected Submission for File Review Panel (Split Layout)
  const [selectedCard, setSelectedCard] = useState(null);

  // Validation & Rejection Modal States
  const [validateModalOpen, setValidateModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [tempNotes, setTempNotes] = useState('');
  const [isActionSubmitting, setIsActionSubmitting] = useState(false);

  const [toastText, setToastText] = useState('');
  const [toastShow, setToastShow] = useState(false);

  const triggerToast = (msg) => {
    setToastText(msg);
    setToastShow(true);
    setTimeout(() => setToastShow(false), 4000);
  };

  const handleOpenValidateModal = (notes) => {
    setTempNotes(notes);
    setValidateModalOpen(true);
  };

  const handleOpenRejectModal = (notes) => {
    setTempNotes(notes);
    setRejectModalOpen(true);
  };

  const handleConfirmValidation = async () => {
    if (!selectedCard || isActionSubmitting) return;
    setIsActionSubmitting(true);
    try {
      const res = await accountConfirmationService.validateSubmission(selectedCard.id, tempNotes);
      if (res && res.success) {
        triggerToast('Pengajuan berhasil divalidasi.');
        setValidateModalOpen(false);
        // Refresh detail item status
        setSelectedCard({ ...selectedCard, status: 'verified', admin_notes: tempNotes });
        refetch();
      } else {
        triggerToast('Gagal memvalidasi pengajuan.');
      }
    } catch (err) {
      triggerToast('Terjadi kesalahan koneksi.');
    } finally {
      setIsActionSubmitting(false);
    }
  };

  const handleConfirmRejection = async (reason) => {
    if (!selectedCard || isActionSubmitting) return;
    setIsActionSubmitting(true);
    try {
      const res = await accountConfirmationService.rejectSubmission(selectedCard.id, reason, tempNotes);
      if (res && res.success) {
        triggerToast('Pengajuan berhasil ditolak.');
        setRejectModalOpen(false);
        // Refresh detail item status
        setSelectedCard({
          ...selectedCard,
          status: 'rejected',
          rejection_reason: reason,
          admin_notes: tempNotes,
        });
        refetch();
      } else {
        triggerToast('Gagal menolak pengajuan.');
      }
    } catch (err) {
      triggerToast('Terjadi kesalahan koneksi.');
    } finally {
      setIsActionSubmitting(false);
    }
  };

  return (
    <AppLayout searchVal={searchVal} setSearchVal={setSearchVal} notificationCount={2}>
      <div className="space-y-6 font-sans select-none">
        {/* Toast Notification Banner */}
        {(toastVisible || toastShow) && (
          <div className="fixed top-6 right-6 z-50 bg-white border border-slate-200 rounded-2xl shadow-xl px-5 py-3.5 flex items-center space-x-3 transition-all duration-300 animate-in slide-in-from-top-4">
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-xs font-bold text-slate-800">{toastText || toastMessage}</span>
          </div>
        )}

        {/* 1. PAGE HEADER TITLE & CONTROLS */}
        <div className="space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Data Konfirmasi Pengajuan</h1>

          {/* Search & Filter Controls */}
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
                aria-label="Pencarian Data Konfirmasi Pengajuan"
                className="w-full py-2.5 pl-10 pr-4 bg-white border border-slate-300/80 rounded-2xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs"
              />
            </div>

            <div className="relative w-full sm:w-52">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter Status Pengajuan"
                className="w-full py-2.5 pl-4 pr-10 bg-white border border-slate-300/80 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pln-blue focus:bg-white transition-all shadow-2xs appearance-none cursor-pointer"
              >
                <option value="all">Semua status</option>
                <option value="pending">Belum divalidasi</option>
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
                type="button"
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

        {/* Error Alert State */}
        {error && (
          <div role="alert" className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between text-xs font-bold text-rose-700">
            <div className="flex items-center space-x-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={refetch}
              className="px-4 py-1.5 bg-rose-600 text-white rounded-xl text-xs font-extrabold hover:bg-rose-700 transition cursor-pointer"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* 2. CARD CONTENT CONTAINER (SUPPORTING SPLIT LAYOUT WHEN A CARD IS SELECTED) */}
        <div className={selectedCard ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start' : 'space-y-6'}>
          {/* LEFT SECTION: SUBMISSION CARDS LIST */}
          <div className={selectedCard ? 'lg:col-span-6 xl:col-span-7 space-y-4' : 'space-y-6'}>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-44 bg-slate-200/80 animate-pulse rounded-2xl"></div>
                ))}
              </div>
            ) : participantsData.length > 0 ? (
              <div className={selectedCard ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'}>
                {participantsData.map((item) => (
                  <SubmissionCard
                    key={item.id}
                    item={item}
                    isSelected={selectedCard?.id === item.id}
                    onClick={() => setSelectedCard(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-500 font-medium shadow-2xs">
                <div className="flex flex-col items-center justify-center space-y-2">
                  <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-sm font-bold text-slate-800">
                    {searchVal || statusFilter !== 'all'
                      ? 'Tidak ditemukan pengajuan yang sesuai.'
                      : 'Belum ada pengajuan.'}
                  </span>
                </div>
              </div>
            )}

            {/* Pagination Component at Bottom of List */}
            <Pagination
              currentPage={currentPage}
              lastPage={lastPage}
              onPageChange={setCurrentPage}
            />
          </div>

          {/* RIGHT SECTION: FILE REVIEW PANEL (WHEN CARD IS CLICKED - WIREFRAMES 2-5) */}
          {selectedCard && (
            <div className="lg:col-span-6 xl:col-span-5 sticky top-6">
              <FileReviewPanel
                item={selectedCard}
                onClose={() => setSelectedCard(null)}
                onOpenValidateModal={handleOpenValidateModal}
                onOpenRejectModal={handleOpenRejectModal}
              />
            </div>
          )}
        </div>

        {/* MODAL 1: VALIDASI CONFIRMATION MODAL */}
        <ValidationConfirmationModal
          isOpen={validateModalOpen}
          isSubmitting={isActionSubmitting}
          onClose={() => setValidateModalOpen(false)}
          onConfirm={handleConfirmValidation}
        />

        {/* MODAL 2: REJECTION CONFIRMATION MODAL */}
        <RejectionConfirmationModal
          isOpen={rejectModalOpen}
          isSubmitting={isActionSubmitting}
          onClose={() => setRejectModalOpen(false)}
          onConfirm={handleConfirmRejection}
        />

        {/* MODAL 3: DELETE CONFIRMATION MODAL */}
        <AccountConfirmationDeleteModal
          isOpen={deleteModalOpen}
          item={selectedItem}
          isDeleting={isDeleting}
          onClose={closeDeleteModal}
          onConfirm={confirmDelete}
        />
      </div>
    </AppLayout>
  );
}
