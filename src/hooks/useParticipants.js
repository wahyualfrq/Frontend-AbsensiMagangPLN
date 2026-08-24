import { useState, useEffect, useCallback } from 'react';
import { participantService } from '../services/participantService';

export function useParticipants() {
  const [searchVal, setSearchVal] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [totalCount, setTotalCount] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [finishedCount, setFinishedCount] = useState(0);

  const [participantsData, setParticipantsData] = useState([]);
  const [lastPage, setLastPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Auto-reset page to 1 when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchVal, statusFilter, divisionFilter]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await participantService.getParticipants({
        search: searchVal,
        status: statusFilter,
        division: divisionFilter,
        page: currentPage,
        perPage: 10,
      });

      if (res && res.success) {
        setTotalCount(res.totalCount || 0);
        setActiveCount(res.activeCount || 0);
        setFinishedCount(res.finishedCount || 0);

        const paginatedObj = res.participants || {};
        const items = Array.isArray(paginatedObj) ? paginatedObj : paginatedObj.data || [];
        setParticipantsData(items);
        setLastPage(paginatedObj.last_page || 1);
        setTotalItems(paginatedObj.total || items.length);

        if (paginatedObj.last_page && currentPage > paginatedObj.last_page) {
          setCurrentPage(paginatedObj.last_page);
        }
      } else {
        setError('Data peserta magang gagal dimuat.');
      }
    } catch (err) {
      setError('Data peserta magang gagal dimuat.');
    } finally {
      setLoading(false);
    }
  }, [searchVal, statusFilter, divisionFilter, currentPage]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleReset = () => {
    setSearchVal('');
    setStatusFilter('all');
    setDivisionFilter('all');
    setCurrentPage(1);
  };

  return {
    searchVal,
    setSearchVal,
    statusFilter,
    setStatusFilter,
    divisionFilter,
    setDivisionFilter,
    currentPage,
    setCurrentPage,
    loading,
    error,
    totalCount,
    activeCount,
    finishedCount,
    participantsData,
    lastPage,
    totalItems,
    handleReset,
    refetch: fetchData,
  };
}
