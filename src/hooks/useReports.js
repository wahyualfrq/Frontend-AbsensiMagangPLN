import { useState, useMemo } from 'react';
import { reportDummy } from '../data/reportDummy';
import { generateReportPdf } from '../utils/generateReportPdf';
import { generateReportExcel } from '../utils/generateReportExcel';
import { downloadFile } from '../utils/downloadFile';

export function useReports() {
  const [searchVal, setSearchVal] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [universityFilter, setUniversityFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const [isExportingExcel, setIsExportingExcel] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const divisionsOptions = ['Perencanaan', 'IT', 'Humas', 'Niaga', 'Distribusi', 'Marketing'];
  const universitiesOptions = [
    'Universitas Multi Data Palembang',
    'Universitas Sriwijaya',
    'Politeknik Negeri Sriwijaya',
    'Universitas Muhammadiyah Palembang',
  ];

  // 1. Filtered Data
  const filteredData = useMemo(() => {
    return reportDummy.filter((item) => {
      // Search
      if (searchVal) {
        const term = searchVal.toLowerCase();
        const match =
          (item.nama || '').toLowerCase().includes(term) ||
          (item.universitas || '').toLowerCase().includes(term) ||
          (item.divisi || '').toLowerCase().includes(term) ||
          (item.mentor || '').toLowerCase().includes(term);
        if (!match) return false;
      }
      // Status
      if (statusFilter !== 'all') {
        if (item.status !== statusFilter) return false;
      }
      // Division
      if (divisionFilter !== 'all') {
        if (item.divisi !== divisionFilter) return false;
      }
      // University
      if (universityFilter !== 'all') {
        if (item.universitas !== universityFilter) return false;
      }
      return true;
    });
  }, [searchVal, statusFilter, divisionFilter, universityFilter]);

  // 2. Metrics calculation
  const totalParticipants = reportDummy.length;
  const activeParticipants = reportDummy.filter((r) => r.status === 'Aktif').length;
  const finishedParticipants = reportDummy.filter((r) => r.status === 'Selesai').length;

  // 3. Pagination (10 items per page)
  const itemsPerPage = 10;
  const lastPage = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const currentPageSafe = Math.min(currentPage, lastPage);

  const paginatedData = useMemo(() => {
    const start = (currentPageSafe - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPageSafe]);

  const handleReset = () => {
    setSearchVal('');
    setStartDate('');
    setEndDate('');
    setStatusFilter('all');
    setDivisionFilter('all');
    setUniversityFilter('all');
    setCurrentPage(1);
  };

  // Direct Excel download based on active filtered dataset
  const handleExportExcel = () => {
    setIsExportingExcel(true);
    setTimeout(() => {
      try {
        const excelBlob = generateReportExcel(filteredData, {
          periodeText: startDate && endDate ? `${startDate} - ${endDate}` : '29 Juni - 31 Agustus 2026',
        });
        downloadFile(excelBlob, 'Laporan_Peserta_Magang.xlsx');
      } catch (err) {
        console.error('Export Excel Error:', err);
      } finally {
        setIsExportingExcel(false);
      }
    }, 300);
  };

  // Direct PDF download based on active filtered dataset (No Print Window!)
  const handleExportPdf = () => {
    setIsExportingPdf(true);
    setTimeout(() => {
      try {
        const pdfBlob = generateReportPdf(filteredData, {
          printedBy: 'Admin / Monitoring',
          periodeText: startDate && endDate ? `${startDate} - ${endDate}` : '29 Juni - 31 Agustus 2026',
        });
        downloadFile(pdfBlob, 'Laporan_Peserta_Magang.pdf');
      } catch (err) {
        console.error('Export PDF Error:', err);
      } finally {
        setIsExportingPdf(false);
      }
    }, 300);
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
    currentPage: currentPageSafe,
    setCurrentPage,
    loading: false,
    error: null,
    totalParticipants,
    activeParticipants,
    finishedParticipants,
    divisionsOptions,
    universitiesOptions,
    reportsData: paginatedData,
    lastPage,
    totalItems: filteredData.length,
    isExportingExcel,
    isExportingPdf,
    handleReset,
    handleExportExcel,
    handleExportPdf,
    refetch: () => {},
  };
}
