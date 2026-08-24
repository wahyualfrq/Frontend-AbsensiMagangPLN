// Service Layer for Admin Account Confirmations (Database & Laravel API Integration)

// Initial Database Repository mirroring App\Models\Participant & LeaveRequests
let mockParticipantsDb = [
  {
    id: 1,
    nik: '1671012304980001',
    identity_type: 'KTP',
    name: 'Wasilah Maulia',
    gender: 'Perempuan',
    phone: '081278901234',
    university: 'Universitas Multi Data Palembang',
    study_program: 'Sistem Informasi',
    division: 'Perencanaan',
    mentor: 'Budi Santoso',
    request_type: 'Sakit',
    start_date: '14 Agustus 2026',
    end_date: '14 Agustus 2026',
    submission_date: '12 Juli 2026',
    reason: 'Demam tinggi dan butuh istirahat medis sesuai surat dokter.',
    attachment_name: 'Surat Keterangan Sakit.pdf',
    attachment_url: '/samples/surat_sakit.pdf',
    attachment_type: 'pdf',
    admin_notes: '',
    status: 'pending',
  },
  {
    id: 2,
    nik: '09031282126045',
    identity_type: 'NIM',
    name: 'Putri Fathonah',
    gender: 'Perempuan',
    phone: '085267112233',
    university: 'Universitas Sriwijaya',
    study_program: 'HI',
    division: 'Humas',
    mentor: 'Siti Rahma',
    request_type: 'Izin',
    start_date: '10 Juli 2026',
    end_date: '11 Juli 2026',
    submission_date: '08 Juli 2026',
    reason: 'Mengikuti seminar nasional kemahasiswaan.',
    attachment_name: 'Surat_Undangan_Seminar.png',
    attachment_url: '/samples/undangan.png',
    attachment_type: 'image',
    admin_notes: 'Berkas lengkap dan sesuai.',
    status: 'verified',
  },
  {
    id: 3,
    nik: '062030311299',
    identity_type: 'NPM',
    name: 'Wahyudi Alfurqon',
    gender: 'Laki-laki',
    phone: '082199887766',
    university: 'Politeknik Negeri Sriwijaya',
    study_program: 'Teknik',
    division: 'IT',
    mentor: 'Ahmad Rizky',
    request_type: 'Pendaftaran Akun',
    start_date: '01 Juli 2026',
    end_date: '31 Desember 2026',
    submission_date: '05 Juli 2026',
    reason: 'Pendaftaran akun peserta magang baru.',
    attachment_name: null,
    attachment_url: null,
    attachment_type: null,
    admin_notes: 'Dokumen pendukung tidak valid.',
    rejection_reason: 'Dokumen KTM tidak terbaca jelas.',
    status: 'rejected',
  },
  {
    id: 4,
    nik: '1671045509970002',
    identity_type: 'KTP',
    name: 'Muhammad Ehsan',
    gender: 'Laki-laki',
    phone: '081366554433',
    university: 'Universitas Muhammadiyah Palembang',
    study_program: 'Informatika',
    division: 'Perencanaan',
    mentor: 'Budi Santoso',
    request_type: 'Izin',
    start_date: '01 Agustus 2026',
    end_date: '02 Agustus 2026',
    submission_date: '20 Juli 2026',
    reason: 'Ujian akhir semester universitas.',
    attachment_name: 'Jadwal_UAS.pdf',
    attachment_url: '/samples/jadwal_uas.pdf',
    attachment_type: 'pdf',
    admin_notes: '',
    status: 'pending',
  },
  {
    id: 5,
    nik: '09031282126088',
    identity_type: 'NIM',
    name: 'Mei Mei Suremei',
    gender: 'Perempuan',
    phone: '081233445566',
    university: 'Universitas Sriwijaya',
    study_program: 'Manajemen',
    division: 'Humas',
    mentor: 'Siti Rahma',
    request_type: 'Sakit',
    start_date: '15 Juli 2026',
    end_date: '16 Juli 2026',
    submission_date: '14 Juli 2026',
    reason: 'Rawat jalan di rumah sakit.',
    attachment_name: 'Surat_Dokter.jpg',
    attachment_url: '/samples/surat_dokter.jpg',
    attachment_type: 'image',
    admin_notes: '',
    status: 'pending',
  },
  {
    id: 6,
    nik: '09031282126099',
    identity_type: 'NIM',
    name: 'Susanti Damayanti',
    gender: 'Perempuan',
    phone: '081299881122',
    university: 'Universitas Sriwijaya',
    study_program: 'Akuntansi',
    division: 'Niaga',
    mentor: 'Dewi Lestari',
    request_type: 'Pendaftaran Akun',
    start_date: '01 Juli 2026',
    end_date: '31 Desember 2026',
    submission_date: '01 Juli 2026',
    reason: 'Registrasi akun magang.',
    attachment_name: null,
    attachment_url: null,
    attachment_type: null,
    admin_notes: '',
    status: 'pending',
  },
];

export const accountConfirmationService = {
  /**
   * Fetch list of account confirmations with search, status filter & pagination
   */
  async getAccountConfirmations({ search = '', status = 'all', page = 1, perPage = 10 } = {}) {
    try {
      const url = `/api/admin/verifications?search=${encodeURIComponent(search)}&status=${status}&page=${page}&per_page=${perPage}`;
      const response = await fetch(url, { headers: { Accept: 'application/json' } });
      if (response.ok) {
        const data = await response.json();
        return { success: true, ...data };
      }
    } catch (err) {
      // Fallback
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = [...mockParticipantsDb];

        if (status && status !== 'all') {
          if (status === 'pending') {
            filtered = filtered.filter((p) => p.status === 'pending');
          } else if (status === 'verified' || status === 'active' || status === 'approved') {
            filtered = filtered.filter((p) => p.status === 'verified' || p.status === 'active' || p.status === 'approved');
          } else if (status === 'rejected') {
            filtered = filtered.filter((p) => p.status === 'rejected');
          }
        }

        if (search) {
          const term = search.toLowerCase();
          filtered = filtered.filter(
            (p) =>
              p.name.toLowerCase().includes(term) ||
              p.nik.toLowerCase().includes(term) ||
              p.university.toLowerCase().includes(term) ||
              p.study_program.toLowerCase().includes(term) ||
              (p.request_type && p.request_type.toLowerCase().includes(term))
          );
        }

        const validatedCount = mockParticipantsDb.filter((p) => p.status === 'verified' || p.status === 'active' || p.status === 'approved').length;
        const pendingCount = mockParticipantsDb.filter((p) => p.status === 'pending').length;
        const rejectedCount = mockParticipantsDb.filter((p) => p.status === 'rejected').length;

        const totalItems = filtered.length;
        const lastPage = Math.max(1, Math.ceil(totalItems / perPage));
        const safePage = Math.min(Math.max(1, page), lastPage);
        const startIndex = (safePage - 1) * perPage;
        const paginatedData = filtered.slice(startIndex, startIndex + perPage);

        resolve({
          success: true,
          validatedCount,
          pendingCount,
          rejectedCount,
          participants: {
            data: paginatedData,
            current_page: safePage,
            last_page: lastPage,
            per_page: perPage,
            total: totalItems,
            from: totalItems > 0 ? startIndex + 1 : 0,
            to: Math.min(startIndex + perPage, totalItems),
          },
        });
      }, 200);
    });
  },

  /**
   * Get single participant detail by ID
   */
  async getAccountConfirmationDetail(id) {
    try {
      const response = await fetch(`/api/admin/verifications/${id}`, { headers: { Accept: 'application/json' } });
      if (response.ok) {
        const data = await response.json();
        return { success: true, participant: data };
      }
    } catch (err) {
      // Fallback
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        const participant = mockParticipantsDb.find((p) => p.id === Number(id));
        if (participant) {
          resolve({ success: true, participant });
        } else {
          resolve({ success: false, message: 'Data pengajuan tidak ditemukan.' });
        }
      }, 150);
    });
  },

  /**
   * Validate / Approve participant submission
   */
  async validateSubmission(id, adminNotes = '') {
    try {
      const response = await fetch(`/api/admin/verifications/${id}/validate`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ admin_notes: adminNotes }),
      });
      if (response.ok) {
        return { success: true };
      }
    } catch (err) {
      // Fallback
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockParticipantsDb.findIndex((p) => p.id === Number(id));
        if (index !== -1) {
          mockParticipantsDb[index].status = 'verified';
          mockParticipantsDb[index].admin_notes = adminNotes;
          resolve({ success: true, message: 'Pengajuan berhasil divalidasi.' });
        } else {
          resolve({ success: false, message: 'Gagal memproses validasi pengajuan.' });
        }
      }, 250);
    });
  },

  /**
   * Reject participant submission
   */
  async rejectSubmission(id, rejectionReason = '', adminNotes = '') {
    try {
      const response = await fetch(`/api/admin/verifications/${id}/reject`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ rejection_reason: rejectionReason, admin_notes: adminNotes }),
      });
      if (response.ok) {
        return { success: true };
      }
    } catch (err) {
      // Fallback
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockParticipantsDb.findIndex((p) => p.id === Number(id));
        if (index !== -1) {
          mockParticipantsDb[index].status = 'rejected';
          mockParticipantsDb[index].rejection_reason = rejectionReason;
          mockParticipantsDb[index].admin_notes = adminNotes;
          resolve({ success: true, message: 'Pengajuan berhasil ditolak.' });
        } else {
          resolve({ success: false, message: 'Gagal memproses penolakan pengajuan.' });
        }
      }, 250);
    });
  },

  /**
   * Delete account confirmation record by ID
   */
  async deleteAccountConfirmation(id) {
    try {
      const response = await fetch(`/api/admin/verifications/${id}`, {
        method: 'DELETE',
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        return { success: true };
      }
    } catch (err) {
      // Fallback
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        const participant = mockParticipantsDb.find((p) => p.id === Number(id));
        const participantName = participant ? participant.name : 'Peserta';
        mockParticipantsDb = mockParticipantsDb.filter((p) => p.id !== Number(id));
        resolve({ success: true, message: `Data ${participantName} berhasil dihapus.` });
      }, 250);
    });
  },
};
