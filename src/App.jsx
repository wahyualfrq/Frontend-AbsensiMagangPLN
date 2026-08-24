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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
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
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/verifications" element={<KonfirmasiAkunPage />} />
        <Route path="/leave-approvals" element={<KonfirmasiIzinPage />} />
        <Route path="/participants" element={<DataPesertaMagangPage />} />
        <Route path="/reports" element={<LaporanPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
