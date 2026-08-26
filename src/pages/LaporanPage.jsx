import React from 'react';
import AppLayout from '../components/layout/AppLayout';
import Pagination from '../components/admin/Pagination';
import ReportSummaryCards from '../components/reports/ReportSummaryCards';
import ReportFilters from '../components/reports/ReportFilters';
import ReportTable from '../components/reports/ReportTable';
import ReportExportButtons from '../components/reports/ReportExportButtons';
import { useReports } from '../hooks/useReports';

export default function LaporanPage() {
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
    <AppLayout searchVal={searchVal} setSearchVal={setSearchVal} notificationCount={2}>
      <div className="space-y-6 font-sans select-none">
        {/* 1. PAGE HEADER & EXPORT BUTTONS */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Laporan Peserta Magang</h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">
              Rekap data kehadiran dan aktivitas peserta magang
            </p>
          </div>

          <ReportExportButtons
            isExportingExcel={isExportingExcel}
            isExportingPdf={isExportingPdf}
            onExportExcel={handleExportExcel}
            onExportPdf={handleExportPdf}
          />
        </div>

        {/* 2. SUMMARY CARDS */}
        <ReportSummaryCards
          totalParticipants={totalParticipants}
          activeParticipants={activeParticipants}
          finishedParticipants={finishedParticipants}
          loading={loading}
        />

        {/* 3. REPORT FILTERS */}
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

        {/* 4. TABEL REKAP PESERTA */}
        <ReportTable
          data={reportsData}
          loading={loading}
          error={error}
        />

        {/* 5. CENTERED FUNCTIONAL PAGINATION */}
        <div className="flex justify-center items-center pt-2 pb-4">
          <Pagination
            currentPage={currentPage}
            lastPage={lastPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </AppLayout>
  );
}
