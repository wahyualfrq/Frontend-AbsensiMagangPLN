import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import FaceEnrollmentPage from './pages/FaceEnrollmentPage';
import VerifiedPage from './pages/VerifiedPage';
import AbsensiHadirPage from './pages/AbsensiHadirPage';
import AbsensiWfhPage from './pages/AbsensiWfhPage';
import AbsensiPulangPage from './pages/AbsensiPulangPage';
import PengajuanIzinPage from './pages/PengajuanIzinPage';
import DashboardPage from './pages/DashboardPage';
import KonfirmasiAkunPage from './pages/KonfirmasiAkunPage';
import KonfirmasiIzinPage from './pages/KonfirmasiIzinPage';
import DataPesertaMagangPage from './pages/DataPesertaMagangPage';
import LaporanPage from './pages/LaporanPage';

// Monitoring Pages
import MonitoringDashboardPage from './pages/monitoring/MonitoringDashboardPage';
import MonitoringKonfirmasiAkunPage from './pages/monitoring/MonitoringKonfirmasiAkunPage';
import MonitoringKonfirmasiIzinPage from './pages/monitoring/MonitoringKonfirmasiIzinPage';
import MonitoringDataPesertaPage from './pages/monitoring/MonitoringDataPesertaPage';
import MonitoringLaporanPage from './pages/monitoring/MonitoringLaporanPage';

// Error Boundary
import { ErrorBoundary } from './components/common/ErrorBoundary';

// Guard for Admin Only Routes
function AdminOnlyRoute({ children }) {
  const userRole = localStorage.getItem('user_role');
  if (userRole === 'monitoring') {
    return <Navigate to="/monitoring" replace />;
  }
  return children;
}

// Guard for Monitoring Routes
function MonitoringRoute({ children }) {
  const userRole = localStorage.getItem('user_role');
  const userToken = localStorage.getItem('auth_token');

  if (!userRole || !userToken) {
    return <Navigate to="/login" replace />;
  }
  return <ErrorBoundary>{children}</ErrorBoundary>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public & Participant Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/register/face-enrollment" element={<FaceEnrollmentPage />} />
        <Route path="/register/verified" element={<VerifiedPage />} />
        <Route path="/attendance/hadir" element={<AbsensiHadirPage />} />
        <Route path="/absensi/hadir" element={<AbsensiHadirPage />} />
        <Route path="/attendance/wfh" element={<AbsensiWfhPage />} />
        <Route path="/absensi/wfh" element={<AbsensiWfhPage />} />
        <Route path="/attendance/pulang" element={<AbsensiPulangPage />} />
        <Route path="/absensi/pulang" element={<AbsensiPulangPage />} />
        <Route path="/leave-requests" element={<PengajuanIzinPage />} />
        <Route path="/pengajuan-izin" element={<PengajuanIzinPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Administrator Routes (Protected from Monitoring) */}
        <Route
          path="/dashboard"
          element={
            <AdminOnlyRoute>
              <DashboardPage />
            </AdminOnlyRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminOnlyRoute>
              <DashboardPage />
            </AdminOnlyRoute>
          }
        />
        <Route
          path="/verifications"
          element={
            <AdminOnlyRoute>
              <KonfirmasiAkunPage />
            </AdminOnlyRoute>
          }
        />
        <Route
          path="/leave-approvals"
          element={
            <AdminOnlyRoute>
              <KonfirmasiIzinPage />
            </AdminOnlyRoute>
          }
        />
        <Route
          path="/participants"
          element={
            <AdminOnlyRoute>
              <DataPesertaMagangPage />
            </AdminOnlyRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <AdminOnlyRoute>
              <LaporanPage />
            </AdminOnlyRoute>
          }
        />

        {/* Monitoring Role Routes (Read-Only) */}
        <Route
          path="/monitoring"
          element={
            <MonitoringRoute>
              <MonitoringDashboardPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/dashboard"
          element={
            <MonitoringRoute>
              <MonitoringDashboardPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/verifications"
          element={
            <MonitoringRoute>
              <MonitoringKonfirmasiAkunPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/konfirmasi-akun"
          element={
            <MonitoringRoute>
              <MonitoringKonfirmasiAkunPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/leave-approvals"
          element={
            <MonitoringRoute>
              <MonitoringKonfirmasiIzinPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/konfirmasi-izin"
          element={
            <MonitoringRoute>
              <MonitoringKonfirmasiIzinPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/participants"
          element={
            <MonitoringRoute>
              <MonitoringDataPesertaPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/peserta"
          element={
            <MonitoringRoute>
              <MonitoringDataPesertaPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/reports"
          element={
            <MonitoringRoute>
              <MonitoringLaporanPage />
            </MonitoringRoute>
          }
        />
        <Route
          path="/monitoring/laporan"
          element={
            <MonitoringRoute>
              <MonitoringLaporanPage />
            </MonitoringRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
