export const FACE_DIRECTIONS = {
  front: {
    key: 'front',
    stepNumber: 1,
    title: 'Hadap Depan',
    instruction: 'Posisikan wajah menghadap kamera',
    nextDirection: 'right',
  },
  right: {
    key: 'right',
    stepNumber: 2,
    title: 'Hadap Kanan',
    instruction: 'Putar wajah perlahan ke kanan',
    nextDirection: 'left',
  },
  left: {
    key: 'left',
    stepNumber: 3,
    title: 'Hadap Kiri',
    instruction: 'Putar wajah perlahan ke kiri',
    nextDirection: null,
  },
};

export const FACE_INSTRUCTIONS = [
  'Pastikan wajah berada dalam frame',
  'Jangan menggunakan masker',
  'Lihat ke arah kamera',
  'Jangan menggunakan foto',
];

export const faceEnrollmentService = {
  async captureFace(direction) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          direction,
          message: `Foto ${FACE_DIRECTIONS[direction]?.title || ''} berhasil diambil`,
        });
      }, 900);
    });
  },

  async saveFaceEnrollment(enrollmentData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Data wajah berhasil disimpan',
        });
      }, 1500);
    });
  },
};
