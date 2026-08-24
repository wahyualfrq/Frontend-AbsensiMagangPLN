import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AttendanceCameraCard from '../components/attendance/AttendanceCameraCard';
import GuestCardInput from '../components/attendance/GuestCardInput';
import AttendanceSuccessModal from '../components/attendance/AttendanceSuccessModal';
import {
  CAPTURE_STATUS,
  ATTENDANCE_STATUS,
  attendanceService,
} from '../services/attendanceService';

export default function AbsensiPulangPage() {
  const navigate = useNavigate();

  // Component State
  const [captureStatus, setCaptureStatus] = useState(CAPTURE_STATUS.IDLE);
  const [guestCardNumber, setGuestCardNumber] = useState('');
  const [attendanceStatus, setAttendanceStatus] = useState(ATTENDANCE_STATUS.IDLE);
  const [errorMessage, setErrorMessage] = useState('');
  const [attendanceResult, setAttendanceResult] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Initial Check for Check-in Status
  useEffect(() => {
    async function checkCheckIn() {
      const res = await attendanceService.getTodayAttendance();
      if (res && res.data && !res.data.hasCheckedIn) {
        setErrorMessage('Anda belum melakukan absensi hadir hari ini.');
      } else if (res && res.data && res.data.hasCheckedOut) {
        setErrorMessage('Anda sudah melakukan absensi pulang hari ini.');
      }
    }
    checkCheckIn();
  }, []);

  // 1. Handle Face Capture (Single photo verification, NOT 3-pose face enrollment)
  const handleCapture = async () => {
    setErrorMessage('');
    setCaptureStatus(CAPTURE_STATUS.CAPTURING);

    try {
      const res = await attendanceService.captureFace();

      if (res && res.success) {
        setCaptureStatus(CAPTURE_STATUS.CAPTURED);
      } else {
        setErrorMessage('Wajah belum terdeteksi. Silakan coba lagi.');
        setCaptureStatus(CAPTURE_STATUS.ERROR);
      }
    } catch (err) {
      setErrorMessage('Gagal melakukan perekaman foto wajah.');
      setCaptureStatus(CAPTURE_STATUS.ERROR);
    }
  };

  // 2. Handle Reset Face Capture
  const handleResetCapture = () => {
    setCaptureStatus(CAPTURE_STATUS.IDLE);
    setErrorMessage('');
  };

  // 3. Validation Rules
  const isFormValid =
    captureStatus === CAPTURE_STATUS.CAPTURED &&
    guestCardNumber.trim().length === 3 &&
    /^[0-9]{3}$/.test(guestCardNumber.trim());

  // 4. Handle Submit Checkout Attendance (Absen Pulang)
  const handleSubmitPulang = async () => {
    if (!isFormValid || attendanceStatus === ATTENDANCE_STATUS.SUBMITTING) return;

    setErrorMessage('');
    setAttendanceStatus(ATTENDANCE_STATUS.SUBMITTING);

    try {
      // Step A: Face Verification
      const verifyRes = await attendanceService.verifyFace();

      if (!verifyRes || !verifyRes.matched) {
        setErrorMessage('Wajah tidak sesuai dengan data face enrollment.');
        setAttendanceStatus(ATTENDANCE_STATUS.ERROR);
        return;
      }

      // Step B: Submit Absensi Pulang to Service/Backend
      const res = await attendanceService.submitPulangAttendance({
        guestCardNumber: guestCardNumber.trim(),
        faceMatched: verifyRes.matched,
        attendanceType: 'pulang',
      });

      if (res && res.success) {
        setAttendanceStatus(ATTENDANCE_STATUS.SUCCESS);
        setAttendanceResult(res.data);
        setShowSuccessModal(true);
      } else {
        setErrorMessage(res.message || 'Absensi pulang gagal diproses.');
        setAttendanceStatus(ATTENDANCE_STATUS.ERROR);
      }
    } catch (err) {
      setErrorMessage('Terjadi kesalahan sistem saat memproses absensi pulang.');
      setAttendanceStatus(ATTENDANCE_STATUS.ERROR);
    }
  };

  return (
    <div className="w-full min-h-screen bg-white text-slate-800 font-sans flex justify-center select-none">
      <div className="w-full max-w-xl min-h-screen mx-auto flex flex-col justify-between p-4 sm:p-6 lg:p-8 box-border">
        {/* 1. HEADER (Top Left: PLN Logo | SIMAGANG) */}
        <header className="flex items-center space-x-3 w-full pt-1 pb-4">
          <img src="/images/logopln.png" alt="Logo PLN" className="h-8 sm:h-9 w-auto object-contain" />
          <span className="text-slate-300 font-light text-xl sm:text-2xl">|</span>
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#0B2545]">SIMAGANG</span>
        </header>

        {/* 2. MAIN CONTENT */}
        <main className="flex-1 my-2 space-y-5">
          {/* Page Title (Matches Wireframe 1) */}
          <div className="border-b border-slate-100 pb-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tracking-tight text-left">
              Absen pulang
            </h1>
          </div>

          {/* Section 1: Camera Card Container (Wireframes 1-3) */}
          <AttendanceCameraCard
            captureStatus={captureStatus}
            onCapture={handleCapture}
            onReset={handleResetCapture}
            errorMessage={errorMessage}
          />

          {/* Section 2: Guest Card Number 3-Digit Input (Wireframes 1-3) */}
          <GuestCardInput
            value={guestCardNumber}
            onChange={(val) => setGuestCardNumber(val)}
          />

          {/* Section 3: Main Submit Button [ Absen ] */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleSubmitPulang}
              disabled={!isFormValid || attendanceStatus === ATTENDANCE_STATUS.SUBMITTING}
              className={`w-full py-4 px-6 font-extrabold rounded-2xl text-sm sm:text-base tracking-wider shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2 ${
                !isFormValid || attendanceStatus === ATTENDANCE_STATUS.SUBMITTING
                  ? 'bg-[#106386]/40 text-white/80 cursor-not-allowed shadow-none'
                  : 'bg-[#106386] hover:bg-[#0C4E6B] text-white hover:shadow-lg active:scale-[0.99]'
              }`}
            >
              {attendanceStatus === ATTENDANCE_STATUS.SUBMITTING ? (
                <span className="flex items-center space-x-2" aria-live="polite">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Memproses Absensi Pulang...</span>
                </span>
              ) : (
                <span>Absen</span>
              )}
            </button>
          </div>
        </main>

        {/* 3. FOOTER */}
        <footer className="w-full text-center py-4 border-t border-slate-100 mt-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-center space-x-1">
            <span>©</span>
            <span>Copyright PLN 2026 | Semua hak dilindungi</span>
          </p>
        </footer>

        {/* 4. SUCCESS MODAL OVERLAY (Wireframe 4) */}
        <AttendanceSuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          onHome={() => navigate('/landing')}
          attendanceData={attendanceResult}
        />
      </div>
    </div>
  );
}
