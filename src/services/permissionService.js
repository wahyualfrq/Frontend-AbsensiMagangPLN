export const PERMISSION_TYPES = [
  { value: 'izin', label: 'Izin' },
  { value: 'sakit', label: 'Sakit' },
];

export const permissionService = {
  async submitPermission(payload) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Pengajuan izin berhasil dikirim',
          data: {
            id: `REQ-${Date.now()}`,
            type: payload.type,
            startDate: payload.startDate,
            endDate: payload.endDate,
            reason: payload.reason,
            attachmentName: payload.attachment ? payload.attachment.name : null,
            submittedAt: new Date().toISOString(),
          },
        });
      }, 1200);
    });
  },
};
