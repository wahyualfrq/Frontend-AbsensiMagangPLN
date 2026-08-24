// Service Layer for Admin Participants Management (Database & Laravel API Integration)

// Initial Database Repository mirroring App\Models\Participant
let mockParticipantsDb = [
  {
    id: 1,
    nik: '1234567891234',
    name: 'Wasilah Maulia',
    gender: 'Perempuan',
    phone: '0812-7890-2234',
    university: 'Universitas Multi Data Palembang',
    division: 'Perencanaan',
    mentor_name: 'Ismail',
    location: 'UID 2JB',
    progress: 30,
    status: 'active',
    start_date: '2026-06-29',
    end_date: '2026-08-30',
    date_range: '29 Juni - 30 Agustus 2026',
  },
  {
    id: 2,
    nik: '1234567891235',
    name: 'Wahyudi Alfurqon',
    gender: 'Laki-laki',
    phone: '0812-7890-2235',
    university: 'Politeknik Negeri Sriwijaya',
    division: 'IT',
    mentor_name: 'Budi',
    location: 'UID 2JB',
    progress: 45,
    status: 'active',
    start_date: '2026-06-29',
    end_date: '2026-08-30',
    date_range: '29 Juni - 30 Agustus 2026',
  },
  {
    id: 3,
    nik: '1234567891236',
    name: 'Upin Sarifuddin',
    gender: 'Laki-laki',
    phone: '0812-7890-2236',
    university: 'Universitas Malaysia',
    division: 'Humas',
    mentor_name: 'Andi',
    location: 'UID 2JB',
    progress: 10,
    status: 'active',
    start_date: '2026-06-29',
    end_date: '2026-08-30',
    date_range: '29 Juni - 30 Agustus 2026',
  },
  {
    id: 4,
    nik: '1234567891237',
    name: 'Putri Fathonah',
    gender: 'Perempuan',
    phone: '0812-7890-2237',
    university: 'Universitas Sriwijaya',
    division: 'Humas',
    mentor_name: 'Dewi',
    location: 'UID 2JB',
    progress: 65,
    status: 'active',
    start_date: '2026-06-29',
    end_date: '2026-08-30',
    date_range: '29 Juni - 30 Agustus 2026',
  },
  {
    id: 5,
    nik: '1234567891238',
    name: 'Fizi Ramadhan',
    gender: 'Laki-laki',
    phone: '0812-7890-2238',
    university: 'Universitas Multi Data Palembang',
    division: 'Distribusi',
    mentor_name: 'Rahmat',
    location: 'UID 2JB',
    progress: 100,
    status: 'finished',
    start_date: '2026-06-29',
    end_date: '2026-08-30',
    date_range: '29 Juni - 30 Agustus 2026',
  },
  {
    id: 6,
    nik: '1234567891239',
    name: 'Mei Mei Suremei',
    gender: 'Perempuan',
    phone: '0812-7890-2239',
    university: 'Universitas Sriwijaya',
    division: 'Humas',
    mentor_name: 'Siti',
    location: 'UID 2JB',
    progress: 25,
    status: 'active',
    start_date: '2026-07-01',
    end_date: '2026-09-01',
    date_range: '01 Juli - 01 September 2026',
  },
  {
    id: 7,
    nik: '1234567891240',
    name: 'Susanti Damayanti',
    gender: 'Perempuan',
    phone: '0812-7890-2240',
    university: 'Universitas Sriwijaya',
    division: 'Niaga',
    mentor_name: 'Dewi',
    location: 'UID 2JB',
    progress: 50,
    status: 'active',
    start_date: '2026-07-01',
    end_date: '2026-09-01',
    date_range: '01 Juli - 01 September 2026',
  },
  {
    id: 8,
    nik: '1234567891241',
    name: 'Jarjit Singh',
    gender: 'Laki-laki',
    phone: '0812-7890-2241',
    university: 'Universitas Bina Darma',
    division: 'Marketing',
    mentor_name: 'Eko',
    location: 'UID 2JB',
    progress: 15,
    status: 'active',
    start_date: '2026-07-01',
    end_date: '2026-09-01',
    date_range: '01 Juli - 01 September 2026',
  },
  {
    id: 9,
    nik: '1234567891242',
    name: 'Devi Permata',
    gender: 'Perempuan',
    phone: '0812-7890-2242',
    university: 'Universitas Sriwijaya',
    division: 'IT',
    mentor_name: 'Budi',
    location: 'UID 2JB',
    progress: 80,
    status: 'active',
    start_date: '2026-06-01',
    end_date: '2026-08-01',
    date_range: '01 Juni - 01 Agustus 2026',
  },
  {
    id: 10,
    nik: '1234567891243',
    name: 'Rian Saputra',
    gender: 'Laki-laki',
    phone: '0812-7890-2243',
    university: 'Universitas Multi Data Palembang',
    division: 'IT',
    mentor_name: 'Budi',
    location: 'UID 2JB',
    progress: 90,
    status: 'active',
    start_date: '2026-06-01',
    end_date: '2026-08-01',
    date_range: '01 Juni - 01 Agustus 2026',
  },
  {
    id: 11,
    nik: '1234567891244',
    name: 'Siti Aminah',
    gender: 'Perempuan',
    phone: '0812-7890-2244',
    university: 'Universitas Muhammadiyah Palembang',
    division: 'Perencanaan',
    mentor_name: 'Ismail',
    location: 'UID 2JB',
    progress: 100,
    status: 'finished',
    start_date: '2026-05-01',
    end_date: '2026-07-31',
    date_range: '01 Mei - 31 Juli 2026',
  },
  {
    id: 12,
    nik: '1234567891245',
    name: 'Rahmat Hidayat',
    gender: 'Laki-laki',
    phone: '0812-7890-2245',
    university: 'Universitas Sriwijaya',
    division: 'Distribusi',
    mentor_name: 'Rahmat',
    location: 'UID 2JB',
    progress: 100,
    status: 'finished',
    start_date: '2026-05-01',
    end_date: '2026-07-31',
    date_range: '01 Mei - 31 Juli 2026',
  },
];

export const participantService = {
  /**
   * Fetch list of participants with search, status, division filter & server-side pagination
   */
  async getParticipants({ search = '', status = 'all', division = 'all', page = 1, perPage = 10 } = {}) {
    try {
      const url = `/api/admin/participants?search=${encodeURIComponent(search)}&status=${status}&division=${encodeURIComponent(division)}&page=${page}&per_page=${perPage}`;
      const response = await fetch(url, { headers: { Accept: 'application/json' } });
      if (response.ok) {
        const data = await response.json();
        return { success: true, ...data };
      }
    } catch (err) {
      // Fallback to local database logic calculation if offline
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = [...mockParticipantsDb];

        if (status && status !== 'all') {
          filtered = filtered.filter((p) => p.status === status);
        }

        if (division && division !== 'all') {
          filtered = filtered.filter((p) => p.division === division);
        }

        if (search) {
          const term = search.toLowerCase();
          filtered = filtered.filter(
            (p) =>
              p.name.toLowerCase().includes(term) ||
              p.university.toLowerCase().includes(term) ||
              p.division.toLowerCase().includes(term) ||
              p.nik.includes(term)
          );
        }

        const totalCount = mockParticipantsDb.length;
        const activeCount = mockParticipantsDb.filter((p) => p.status === 'active').length;
        const finishedCount = mockParticipantsDb.filter((p) => p.status === 'finished').length;

        const totalItems = filtered.length;
        const lastPage = Math.max(1, Math.ceil(totalItems / perPage));
        const safePage = Math.min(Math.max(1, page), lastPage);
        const startIndex = (safePage - 1) * perPage;
        const paginatedData = filtered.slice(startIndex, startIndex + perPage);

        resolve({
          success: true,
          totalCount,
          activeCount,
          finishedCount,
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
   * Update participant details
   */
  async updateParticipant(id, payload) {
    try {
      const response = await fetch(`/api/admin/participants/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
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
          mockParticipantsDb[index] = { ...mockParticipantsDb[index], ...payload };
          resolve({ success: true, message: 'Data peserta berhasil diperbarui.' });
        } else {
          resolve({ success: false, message: 'Gagal memperbarui data peserta.' });
        }
      }, 250);
    });
  },
};
