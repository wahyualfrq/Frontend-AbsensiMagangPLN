import React, { useState, useEffect } from 'react';
import MonitoringSidebar from '../../components/layout/MonitoringSidebar';
import MonitoringHeader from '../../components/layout/MonitoringHeader';
import Pagination from '../../components/admin/Pagination';
import ParticipantInfo from '../../components/admin/ParticipantInfo';
import { monitoringService } from '../../services/monitoringService';

export default function MonitoringDataPesertaPage() {
  const [searchVal, setSearchVal] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [participantsList, setParticipantsList] = useState([]);
  const [selectedParticipant, setSelectedParticipant] = useState(null);

  useEffect(() => {
    monitoringService.getParticipants(searchVal, statusFilter, divisionFilter).then((res) => {
      if (res && res.success) {
        setParticipantsList(Array.isArray(res.participants) ? res.participants : []);
      }
    });
  }, [searchVal, statusFilter, divisionFilter]);

  const divisions = ['Perencanaan', 'IT', 'Humas', 'Niaga', 'Distribusi', 'Marketing'];

  return (
    <div className="flex h-screen bg-[#EBF1F5] font-sans antialiased overflow-hidden select-none">
      <MonitoringSidebar />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <MonitoringHeader searchVal={searchVal} setSearchVal={setSearchVal} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header Title Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Data Peserta Magang</h1>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">
                Daftar seluruh peserta magang PLN UID S2JB.
              </p>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2.5 bg-white border border-slate-300/90 rounded-2xl text-xs font-extrabold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] shadow-2xs cursor-pointer"
              >
                <option value="all">Semua Status</option>
                <option value="active">Aktif</option>
                <option value="finished">Selesai</option>
              </select>

              {/* Division Filter */}
              <select
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
                className="px-4 py-2.5 bg-white border border-slate-300/90 rounded-2xl text-xs font-extrabold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#00A2E9] shadow-2xs cursor-pointer"
              >
                <option value="all">Semua Divisi</option>
                {divisions.map((div) => (
                  <option key={div} value={div}>
                    {div}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Participant Cards Grid */}
          {participantsList.length === 0 ? (
            <div className="p-12 bg-white rounded-3xl text-center text-xs font-bold text-slate-400">
              Tidak ada data peserta magang ditemukan.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {participantsList.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-4"
                >
                  <ParticipantInfo
                    name={p.name}
                    university={p.university}
                    studyProgram={p.study_program}
                    status={p.status}
                    mentorName={p.mentor_name}
                    dateRange={p.date_range}
                  />

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-500">Divisi: {p.division}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedParticipant(p)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs transition cursor-pointer"
                    >
                      Detail
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Read-Only Participant Detail Modal */}
          {selectedParticipant && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5 border border-slate-200 animate-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-base font-extrabold text-slate-900">Detail Peserta Magang</h3>
                  <button
                    type="button"
                    onClick={() => setSelectedParticipant(null)}
                    className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-xs font-bold transition cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3 text-xs font-semibold text-slate-700">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Nama Lengkap</span>
                    <span className="font-extrabold text-slate-900">{selectedParticipant.name}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Universitas / Sekolah</span>
                    <span className="font-bold text-slate-800">{selectedParticipant.university}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Program Studi</span>
                    <span className="font-bold text-slate-800">{selectedParticipant.study_program || '-'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Divisi Penempatan</span>
                    <span className="font-bold text-slate-800">{selectedParticipant.division}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Pembimbing / Mentor</span>
                    <span className="font-bold text-slate-800">{selectedParticipant.mentor_name || '-'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Periode Magang</span>
                    <span className="font-extrabold text-[#00A2E9]">{selectedParticipant.date_range}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
