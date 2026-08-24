import { useState, useEffect, useCallback } from 'react';
import { accountConfirmationService } from '../services/accountConfirmationService';

export function useAccountConfirmations() {
  const [searchVal, setSearchVal] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [validatedCount, setValidatedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [rejectedCount, setRejectedCount] = useState(0);

  const [participantsData, setParticipantsData] = useState([]);
  const [lastPage, setLastPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Delete Modal & Toast State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 4000);
  };

  // Reset page to 1 when search or status filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchVal, statusFilter]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await accountConfirmationService.getAccountConfirmations({
        search: searchVal,
        status: statusFilter,
        page: currentPage,
        perPage: 10,
      });

      if (res && res.success) {
        setValidatedCount(res.validatedCount || 0);
        setPendingCount(res.pendingCount || 0);
        setRejectedCount(res.rejectedCount || 0);

        const paginatedObj = res.participants || {};
        const items = Array.isArray(paginatedObj) ? paginatedObj : paginatedObj.data || [];
        setParticipantsData(items);
        setLastPage(paginatedObj.last_page || 1);
        setTotalItems(paginatedObj.total || items.length);

        // Edge case: If current page > lastPage and totalItems > 0, adjust page
        if (paginatedObj.last_page && currentPage > paginatedObj.last_page) {
          setCurrentPage(paginatedObj.last_page);
        }
      } else {
        setError('Data konfirmasi akun gagal dimuat.');
      }
    } catch (err) {
      setError('Data konfirmasi akun gagal dimuat.');
    } finally {
      setLoading(false);
    }
  }, [searchVal, statusFilter, currentPage]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const openDeleteModal = (item) => {
    setSelectedItem(item);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    if (isDeleting) return; // Prevent closing while deleting
    setDeleteModalOpen(false);
    setSelectedItem(null);
  };

  const confirmDelete = async () => {
    if (!selectedItem || isDeleting) return;
    setIsDeleting(true);
    try {
      const res = await accountConfirmationService.deleteAccountConfirmation(selectedItem.id);
      if (res && res.success) {
        showToast(res.message || `Data ${selectedItem.name} berhasil dihapus.`);
        setDeleteModalOpen(false);
        setSelectedItem(null);

        // Check if deleting the last item on the page
        if (participantsData.length === 1 && currentPage > 1) {
          setCurrentPage(currentPage - 1);
        } else {
          fetchData();
        }
      } else {
        showToast('Gagal menghapus data konfirmasi akun.');
      }
    } catch (err) {
      showToast('Gagal menghapus data konfirmasi akun.');
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    searchVal,
    setSearchVal,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    loading,
    error,
    validatedCount,
    pendingCount,
    rejectedCount,
    participantsData,
    lastPage,
    totalItems,
    deleteModalOpen,
    selectedItem,
    isDeleting,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
    toastMessage,
    toastVisible,
    refetch: fetchData,
  };
}
