import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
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
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/verifications" element={<KonfirmasiAkunPage />} />
        <Route path="/leave-requests" element={<KonfirmasiIzinPage />} />
        <Route path="/participants" element={<DataPesertaMagangPage />} />
        <Route path="/reports" element={<LaporanPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
