import { useState, useEffect, useCallback } from 'react';
import { dashboardService } from '../services/dashboardService';

export function useDashboard(searchVal = '') {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);

  // Auto-reset page to 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchVal]);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await dashboardService.getDashboardData({
        search: searchVal,
        page: currentPage,
        perPage: 5,
      });

      if (res && res.success) {
        setDashboardData(res);
      } else {
        setError('Gagal memuat data dashboard.');
      }
    } catch (err) {
      setError('Terjadi kesalahan saat memuat data dashboard.');
    } finally {
      setLoading(false);
    }
  }, [searchVal, currentPage]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const summary = dashboardData?.summary || {
    total_participants: 50,
    today_hadir: 43,
    today_wfh: 5,
    today_leave: 2,
  };

  const unabsentParticipants = dashboardData?.unabsent_participants || [];

  const activity = dashboardData?.today_activity || {
    earliest_checkin: { time: '07.15', name: 'Vira Calista' },
    latest_checkin: { time: '07.55', name: 'Putri Fathonah' },
    avg_checkin_time: '07.40',
    attendance_rate: '95%',
  };

  const historyObj = dashboardData?.attendance_history || {};
  const historyData = Array.isArray(historyObj) ? historyObj : historyObj.data || [];
  const lastPage = historyObj.last_page || 1;
  const totalItems = historyObj.total || historyData.length;

  return {
    loading,
    error,
    summary,
    unabsentParticipants,
    activity,
    historyData,
    currentPage,
    lastPage,
    totalItems,
    setCurrentPage,
    refetch: fetchDashboard,
  };
}
