import React, { useState, useEffect } from 'react';
import MonitoringSidebar from '../../components/layout/MonitoringSidebar';
import MonitoringHeader from '../../components/layout/MonitoringHeader';
import Pagination from '../../components/admin/Pagination';
import StatCard from '../../components/StatCard';
import ParticipantList from '../../components/ParticipantList';
import AttendanceTable from '../../components/AttendanceTable';
import { monitoringService } from '../../services/monitoringService';

export default function MonitoringDashboardPage() {
  const [searchVal, setSearchVal] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState({
    metrics: { totalPeserta: 50, pesertaHadir: 43, pesertaWFH: 5, izinSakit: 2 },
    unattendedList: [],
    activitySummary: { earliestCheckIn: '07.15', latestCheckIn: '07.55', avgCheckIn: '07.40', attendanceRate: '95%' },
    historyList: [],
    lastPage: 1,
  });

  useEffect(() => {
    monitoringService.getDashboard(searchVal, currentPage).then((res) => {
      if (res && res.success) {
        setData(res);
      }
    });
  }, [searchVal, currentPage]);

  const { metrics, unattendedList, activitySummary, historyList, lastPage } = data;

  return (
    <div className="flex h-screen bg-[#EBF1F5] font-sans antialiased overflow-hidden select-none">
      <MonitoringSidebar />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <MonitoringHeader searchVal={searchVal} setSearchVal={setSearchVal} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* 1. Summary Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <StatCard
              title="Total Peserta"
              count={metrics.totalPeserta}
              icon="👥"
              bgIconClass="bg-[#EBF8FF]"
              textIconClass="text-[#00A2E9]"
            />
            <StatCard
              title="Peserta Hadir"
              count={metrics.pesertaHadir}
              icon="☑️"
              bgIconClass="bg-emerald-50"
              textIconClass="text-emerald-600"
            />
            <StatCard
              title="Peserta WFH"
              count={metrics.pesertaWFH}
              icon="🏠"
              bgIconClass="bg-blue-50"
              textIconClass="text-blue-600"
            />
            <StatCard
              title="Izin / Sakit"
              count={metrics.izinSakit}
              icon="📋"
              bgIconClass="bg-amber-50"
              textIconClass="text-amber-600"
            />
          </div>

          {/* 2. Middle Grid: Unattended List & Today Activity Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Peserta belum Absen */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
                  <span>🕒</span>
                  <span>Peserta yang belum Absen</span>
                </h3>
              </div>
              <ParticipantList unattendedList={unattendedList} />
            </div>

            {/* Aktivitas Absensi Hari Ini */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 mb-4 flex items-center space-x-2">
                <span>📈</span>
                <span>Aktivitas Absensi Hari Ini</span>
              </h3>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Check-in terawal</p>
                  <p className="text-lg font-black text-slate-900 mt-0.5">{activitySummary.earliestCheckIn}</p>
                  <p className="text-[10px] font-bold text-slate-500 truncate">{activitySummary.earliestName}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Check-in terakhir</p>
                  <p className="text-lg font-black text-slate-900 mt-0.5">{activitySummary.latestCheckIn}</p>
                  <p className="text-[10px] font-bold text-slate-500 truncate">{activitySummary.latestName}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Rata-rata check-in</p>
                  <p className="text-lg font-black text-slate-900 mt-0.5">{activitySummary.avgCheckIn}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Tingkat kehadiran</p>
                  <p className="text-lg font-black text-emerald-600 mt-0.5">{activitySummary.attendanceRate}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Riwayat Absen Table & Centered Pagination */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-4">
            <h3 className="text-base font-black text-slate-900">Riwayat Absen</h3>
            <AttendanceTable historyList={historyList} />

            {lastPage > 1 && (
              <div className="pt-2">
                <Pagination currentPage={currentPage} lastPage={lastPage} onPageChange={setCurrentPage} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
