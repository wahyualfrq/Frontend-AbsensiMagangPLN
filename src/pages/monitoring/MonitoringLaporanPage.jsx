import React from 'react';
import MonitoringSidebar from '../../components/layout/MonitoringSidebar';
import MonitoringHeader from '../../components/layout/MonitoringHeader';
import ReportSummaryCards from '../../components/reports/ReportSummaryCards';
import ReportFilters from '../../components/reports/ReportFilters';
import ReportTable from '../../components/reports/ReportTable';
import ReportExportButtons from '../../components/reports/ReportExportButtons';
import Pagination from '../../components/admin/Pagination';
import { useReports } from '../../hooks/useReports';

export default function MonitoringLaporanPage() {
  const {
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
    isExportingExcel,
    isExportingPdf,
    handleReset,
    handleExportExcel,
    handleExportPdf,
  } = useReports();

  return (
    <div className="flex h-screen bg-[#EBF1F5] font-sans antialiased overflow-hidden select-none">
      <MonitoringSidebar />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <MonitoringHeader searchVal={searchVal} setSearchVal={setSearchVal} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* 1. Header Title & Export Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Laporan Peserta Magang</h1>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">
                Rekap data kehadiran dan aktivitas peserta magang
              </p>
            </div>

            {/* Export PDF & Export Excel Buttons */}
            <ReportExportButtons
              isExportingExcel={isExportingExcel}
              isExportingPdf={isExportingPdf}
              onExportExcel={handleExportExcel}
              onExportPdf={handleExportPdf}
            />
          </div>

          {/* 2. Summary Cards */}
          <ReportSummaryCards
            totalParticipants={totalParticipants}
            activeParticipants={activeParticipants}
            finishedParticipants={finishedParticipants}
            loading={loading}
          />

          {/* 3. Filter Bar */}
          <ReportFilters
            searchVal={searchVal}
            setSearchVal={setSearchVal}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            divisionFilter={divisionFilter}
            setDivisionFilter={setDivisionFilter}
            universityFilter={universityFilter}
            setUniversityFilter={setUniversityFilter}
            divisionsOptions={divisionsOptions}
            universitiesOptions={universitiesOptions}
            onReset={handleReset}
          />

          {/* 4. Laporan Data Table */}
          <div className="space-y-4">
            <ReportTable data={reportsData} loading={loading} error={error} />

            {/* Pagination */}
            <div className="flex justify-center items-center pt-2 pb-4">
              <Pagination currentPage={currentPage} lastPage={lastPage} onPageChange={setCurrentPage} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
