export const CAPTURE_STATUS = {
  IDLE: 'idle',
  CAPTURING: 'capturing',
  CAPTURED: 'captured',
  ERROR: 'error',
};

export const ATTENDANCE_STATUS = {
  IDLE: 'idle',
  SUBMITTING: 'submitting',
  SUCCESS: 'success',
  ERROR: 'error',
};

// In-memory mock storage for session attendance verification
let currentSessionAttendance = {
  hasCheckedIn: true,
  checkInTime: '07.45 WIB',
  guestCardNumber: '123',
  hasCheckedOut: false,
  checkOutTime: null,
};

export const attendanceService = {
  async captureFace() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          confidence: 0.98,
          message: 'Wajah berhasil diambil',
        });
      }, 800);
    });
  },

  async verifyFace() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          matched: true,
          message: 'Wajah sesuai dengan data face enrollment',
        });
      }, 600);
    });
  },

  async submitAttendance(payload) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const now = new Date();
        const months = [
          'Januari',
          'Februari',
          'Maret',
          'April',
          'Mei',
          'Juni',
          'Juli',
          'Agustus',
          'September',
          'Oktober',
          'November',
          'Desember',
        ];

        const formattedDate = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const checkInTime = `${hours}.${minutes} WIB`;

        currentSessionAttendance = {
          hasCheckedIn: true,
          checkInTime: checkInTime,
          guestCardNumber: payload.guestCardNumber || '123',
          hasCheckedOut: false,
          checkOutTime: null,
        };

        resolve({
          success: true,
          data: {
            date: formattedDate,
            timeStatus: 'Tepat Waktu',
            checkIn: checkInTime,
            checkOut: '-',
            attendanceStatus: 'Hadir',
            guestCardNumber: payload.guestCardNumber || '123',
          },
        });
      }, 1000);
    });
  },

  async submitWfhAttendance(payload) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const now = new Date();
        const months = [
          'Januari',
          'Februari',
          'Maret',
          'April',
          'Mei',
          'Juni',
          'Juli',
          'Agustus',
          'September',
          'Oktober',
          'November',
          'Desember',
        ];

        const formattedDate = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const checkInTime = `${hours}.${minutes} WIB`;

        resolve({
          success: true,
          data: {
            date: formattedDate,
            timeStatus: 'Tepat Waktu',
            checkIn: checkInTime,
            checkOut: '-',
            attendanceStatus: 'Hadir',
            guestCardNumber: '-',
          },
        });
      }, 1000);
    });
  },

  async getTodayAttendance() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          data: currentSessionAttendance,
        });
      }, 200);
    });
  },

  async submitPulangAttendance(payload) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Step 1: Check check-in status
        if (!currentSessionAttendance.hasCheckedIn) {
          resolve({
            success: false,
            errorCode: 'NO_CHECKIN',
            message: 'Anda belum melakukan absensi hadir hari ini.',
          });
          return;
        }

        // Step 2: Check double checkout
        if (currentSessionAttendance.hasCheckedOut) {
          resolve({
            success: false,
            errorCode: 'ALREADY_CHECKED_OUT',
            message: 'Anda sudah melakukan absensi pulang hari ini.',
          });
          return;
        }

        // Step 3: Validate guest card number match
        if (payload.guestCardNumber !== currentSessionAttendance.guestCardNumber) {
          resolve({
            success: false,
            errorCode: 'INVALID_CARD',
            message: 'Nomor kartu tamu tidak sesuai dengan absensi hadir.',
          });
          return;
        }

        // Step 4: Validate face match
        if (payload.faceMatched === false) {
          resolve({
            success: false,
            errorCode: 'FACE_MISMATCH',
            message: 'Wajah tidak sesuai dengan data face enrollment.',
          });
          return;
        }

        const now = new Date();
        const months = [
          'Januari',
          'Februari',
          'Maret',
          'April',
          'Mei',
          'Juni',
          'Juli',
          'Agustus',
          'September',
          'Oktober',
          'November',
          'Desember',
        ];

        const formattedDate = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const checkOutTime = `${hours}.${minutes} WIB`;

        currentSessionAttendance.hasCheckedOut = true;
        currentSessionAttendance.checkOutTime = checkOutTime;

        resolve({
          success: true,
          data: {
            date: formattedDate,
            timeStatus: 'Terlambat', // 'Terlambat' or 'Tepat Waktu'
            checkIn: currentSessionAttendance.checkInTime || '07.45 WIB',
            checkOut: checkOutTime,
            attendanceStatus: 'Hadir',
            guestCardNumber: payload.guestCardNumber,
          },
        });
      }, 1000);
    });
  },
};
