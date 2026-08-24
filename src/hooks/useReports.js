import { useState, useEffect, useCallback } from 'react';
import { reportService } from '../services/reportService';

export function useReports() {
  const [searchVal, setSearchVal] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [universityFilter, setUniversityFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [totalParticipants, setTotalParticipants] = useState(0);
  const [activeParticipants, setActiveParticipants] = useState(0);
  const [finishedParticipants, setFinishedParticipants] = useState(0);

  const [divisionsOptions, setDivisionsOptions] = useState([]);
  const [universitiesOptions, setUniversitiesOptions] = useState([]);

  const [reportsData, setReportsData] = useState([]);
  const [lastPage, setLastPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [isExportingExcel, setIsExportingExcel] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  // Auto reset page to 1 on filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchVal, startDate, endDate, statusFilter, divisionFilter, universityFilter]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await reportService.getReports({
        search: searchVal,
        startDate,
        endDate,
        status: statusFilter,
        division: divisionFilter,
        university: universityFilter,
        page: currentPage,
        perPage: 10,
      });

      if (res && res.success) {
        setTotalParticipants(res.totalParticipants || 0);
        setActiveParticipants(res.activeParticipants || 0);
        setFinishedParticipants(res.finishedParticipants || 0);

        if (res.divisions) setDivisionsOptions(res.divisions);
        if (res.universities) setUniversitiesOptions(res.universities);

        const paginatedObj = res.reports || {};
        const items = Array.isArray(paginatedObj) ? paginatedObj : paginatedObj.data || [];
        setReportsData(items);
        setLastPage(paginatedObj.last_page || 1);
        setTotalItems(paginatedObj.total || items.length);

        if (paginatedObj.last_page && currentPage > paginatedObj.last_page) {
          setCurrentPage(paginatedObj.last_page);
        }
      } else {
        setError('Gagal memuat data laporan');
      }
    } catch (err) {
      setError('Gagal memuat data laporan');
    } finally {
      setLoading(false);
    }
  }, [searchVal, startDate, endDate, statusFilter, divisionFilter, universityFilter, currentPage]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleReset = () => {
    setSearchVal('');
    setStartDate('');
    setEndDate('');
    setStatusFilter('all');
    setDivisionFilter('all');
    setUniversityFilter('all');
    setCurrentPage(1);
  };

  const handleExportExcel = async () => {
    setIsExportingExcel(true);
    try {
      await reportService.exportExcel({
        search: searchVal,
        start_date: startDate,
        end_date: endDate,
        status: statusFilter,
        division: divisionFilter,
        university: universityFilter,
      });
    } finally {
      setTimeout(() => setIsExportingExcel(false), 1500);
    }
  };

  const handleExportPdf = async () => {
    setIsExportingPdf(true);
    try {
      await reportService.exportPdf({
        search: searchVal,
        start_date: startDate,
        end_date: endDate,
        status: statusFilter,
        division: divisionFilter,
        university: universityFilter,
      });
    } finally {
      setTimeout(() => setIsExportingPdf(false), 1500);
    }
  };

  return {
    searchVal,
    setSearchVal,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    statusFilter,
    setStatusFilter,
    divisionFilter,
    setDivisionFilter,
    universityFilter,
    setUniversityFilter,
    currentPage,
    setCurrentPage,
    loading,
    error,
    totalParticipants,
    activeParticipants,
    finishedParticipants,
    divisionsOptions,
    universitiesOptions,
    reportsData,
    lastPage,
    totalItems,
    isExportingExcel,
    isExportingPdf,
    handleReset,
    handleExportExcel,
    handleExportPdf,
    refetch: fetchData,
  };
}
