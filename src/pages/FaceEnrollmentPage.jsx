import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FaceEnrollmentStepper from '../components/face-enrollment/FaceEnrollmentStepper';
import FaceCaptureCard from '../components/face-enrollment/FaceCaptureCard';
import FaceInstruction from '../components/face-enrollment/FaceInstruction';
import FaceEnrollmentStatus from '../components/face-enrollment/FaceEnrollmentStatus';
import {
  FACE_DIRECTIONS,
  faceEnrollmentService,
} from '../services/faceEnrollmentService';

export default function FaceEnrollmentPage() {
  const navigate = useNavigate();

  // State Machine for Face Enrollment Flow
  const [currentDirectionKey, setCurrentDirectionKey] = useState('front');
  const [captureStatus, setCaptureStatus] = useState('idle'); // 'idle' | 'capturing' | 'saving' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [capturedPhotos, setCapturedPhotos] = useState({
    front: null,
    right: null,
    left: null,
  });

  const currentDirectionConfig = FACE_DIRECTIONS[currentDirectionKey] || FACE_DIRECTIONS.front;

  const handleCapture = async () => {
    setErrorMessage('');
    setCaptureStatus('capturing');

    try {
      // 1. Capture Face API Call (Dummy Abstraction)
      const res = await faceEnrollmentService.captureFace(currentDirectionKey);

      if (!res || !res.success) {
        setErrorMessage('Wajah belum terdeteksi. Pastikan wajah berada di dalam frame.');
        setCaptureStatus('error');
        return;
      }

      // Record captured photo state
      const updatedPhotos = {
        ...capturedPhotos,
        [currentDirectionKey]: true,
      };
      setCapturedPhotos(updatedPhotos);

      // 2. Check next direction step
      const nextKey = currentDirectionConfig.nextDirection;

      if (nextKey) {
        // Move to next step (front -> right -> left)
        setCurrentDirectionKey(nextKey);
        setCaptureStatus('idle');
      } else {
        // 3. All 3 directions captured -> Start Saving State (Wireframe 4)
        setCaptureStatus('saving');

        const saveRes = await faceEnrollmentService.saveFaceEnrollment(updatedPhotos);

        if (saveRes && saveRes.success) {
          // 4. Navigate to Verified Page (Step 3)
          navigate('/register/verified');
        } else {
          setErrorMessage('Gagal menyimpan data wajah. Silakan coba lagi.');
          setCaptureStatus('error');
        }
      }
    } catch (err) {
      setErrorMessage('Terjadi kesalahan pada sistem perekaman wajah.');
      setCaptureStatus('error');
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

        {/* 2. STEPPER PROGRESS (Step 2: Face Enrollment Active) */}
        <FaceEnrollmentStepper currentStep={2} />

        {/* 3. MAIN CONTENT */}
        <main className="flex-1 my-4 space-y-6">
          {/* Camera Viewfinder Card (Wireframes 1, 2, 3) */}
          <FaceCaptureCard
            directionConfig={currentDirectionConfig}
            captureStatus={captureStatus}
            onCapture={handleCapture}
            errorMessage={errorMessage}
          />

          {/* Petunjuk Pengambilan Wajah Section (Wireframes 1, 2, 3) */}
          <FaceInstruction />
        </main>

        {/* 4. FOOTER */}
        <footer className="w-full text-center py-4 border-t border-slate-100 mt-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-center space-x-1">
            <span>©</span>
            <span>Copyright PLN 2026 | Semua hak dilindungi</span>
          </p>
        </footer>

        {/* 5. SAVING OVERLAY MODAL (Wireframe 4) */}
        <FaceEnrollmentStatus status={captureStatus} />
      </div>
    </div>
  );
}
