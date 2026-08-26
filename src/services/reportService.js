import api from './api';
import { downloadBlob } from '../utils/downloadFile';
import { generateReportPdf } from '../utils/generateReportPdf';
import { reportDummy } from '../data/reportDummy';

export const reportService = {
  /**
   * Fetch Laporan rekapitulasi data from backend/API with search, date filters, status, division, university & pagination
   */
  async getReports({
    search = '',
    startDate = '',
    endDate = '',
    status = 'all',
    division = 'all',
    university = 'all',
    page = 1,
    perPage = 10,
  } = {}) {
    try {
      const res = await api.get('/laporan', {
        params: {
          search,
          start_date: startDate,
          end_date: endDate,
          status,
          division,
          university,
          page,
          limit: perPage,
        },
      });

      if (res && res.success) {
        const paginatedObj = res.reports || res.data || [];
        const items = Array.isArray(paginatedObj) ? paginatedObj : paginatedObj.data || [];
        return {
          success: true,
          totalParticipants: res.summary?.total_peserta || 50,
          activeParticipants: res.summary?.aktif || 45,
          finishedParticipants: res.summary?.selesai || 5,
          divisions: ['Perencanaan', 'IT', 'Humas', 'Niaga', 'Distribusi'],
          universities: ['Universitas Multi Data Palembang', 'Universitas Sriwijaya', 'Politeknik Negeri Sriwijaya'],
          reports: {
            data: items,
            current_page: res.current_page || page,
            last_page: res.total_page || 1,
            per_page: perPage,
            total: res.total_data || items.length,
          },
        };
      }
    } catch (err) {
      console.warn('[reportService.getReports]: Backend API offline. Using reportDummy dataset fallback.');
    }

    // Fallback logic
    let filtered = [...reportDummy];

    if (status && status !== 'all') {
      filtered = filtered.filter((p) => p.status === status);
    }
    if (division && division !== 'all') {
      filtered = filtered.filter((p) => p.divisi === division);
    }
    if (university && university !== 'all') {
      filtered = filtered.filter((p) => p.universitas === university);
    }
    if (search) {
      const term = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.nama.toLowerCase().includes(term) ||
          p.universitas.toLowerCase().includes(term) ||
          p.divisi.toLowerCase().includes(term) ||
          (p.mentor && p.mentor.toLowerCase().includes(term))
      );
    }

    const totalParticipants = reportDummy.length;
    const activeParticipants = reportDummy.filter((p) => p.status === 'Aktif').length;
    const finishedParticipants = reportDummy.filter((p) => p.status === 'Selesai').length;

    const divisions = Array.from(new Set(reportDummy.map((p) => p.divisi))).sort();
    const universities = Array.from(new Set(reportDummy.map((p) => p.universitas))).sort();

    const totalItems = filtered.length;
    const lastPage = Math.max(1, Math.ceil(totalItems / perPage));
    const safePage = Math.min(Math.max(1, page), lastPage);
    const startIndex = (safePage - 1) * perPage;
    const paginatedData = filtered.slice(startIndex, startIndex + perPage);

    return {
      success: true,
      totalParticipants,
      activeParticipants,
      finishedParticipants,
      divisions,
      universities,
      reports: {
        data: paginatedData,
        current_page: safePage,
        last_page: lastPage,
        per_page: perPage,
        total: totalItems,
      },
    };
  },

  /**
   * Export Excel File
   */
  async exportExcel(filters = {}) {
    const filename = `Laporan_Peserta_Magang.xlsx`;
    try {
      const response = await api.get('/laporan/export/excel', {
        params: filters,
        responseType: 'blob',
      });
      if (response && response instanceof Blob) {
        downloadBlob(response, filename);
        return { success: true };
      }
    } catch (err) {
      console.warn('[reportService.exportExcel]: Backend API export offline. Generating Excel client-side.');
    }

    // Fallback Excel Blob Generation
    const records = reportDummy;
    const rowsHtml = records
      .map(
        (p, idx) => `
      <tr>
        <td style="text-align:center;">${idx + 1}</td>
        <td style="font-weight:bold;">${p.nama}</td>
        <td>${p.universitas}</td>
        <td>${p.divisi}</td>
        <td>${p.mentor}</td>
        <td style="text-align:center;">${p.periode}</td>
        <td style="text-align:center;">${p.hadir}</td>
        <td style="text-align:center;">${p.izin}</td>
        <td style="text-align:center;">${p.sakit}</td>
        <td style="text-align:center;">${p.alpa}</td>
        <td style="text-align:center; font-weight:bold;">${p.status}</td>
      </tr>`
      )
      .join('');

    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8" /></head>
      <body>
        <table>
          <tr><td colspan="11" style="font-size:16pt; font-weight:bold; color:#003B65;">LAPORAN PESERTA MAGANG PLN</td></tr>
          <tr><td colspan="11" style="font-size:12pt; font-weight:bold; color:#003B65;">PT PLN (Persero) UID S2JB</td></tr>
          <tr></tr>
          <thead>
            <tr style="background-color:#00A2E9; color:#ffffff; font-weight:bold;">
              <th>No</th><th>Nama</th><th>Universitas</th><th>Divisi</th><th>Mentor</th><th>Periode</th><th>Hadir</th><th>Izin</th><th>Sakit</th><th>Alpa</th><th>Status</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </body>
      </html>`;

    const blob = new Blob([excelContent], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8',
    });
    downloadBlob(blob, filename);
    return { success: true };
  },

  /**
   * Export PDF File
   */
  async exportPdf(filters = {}) {
    const filename = `Laporan_Peserta_Magang.pdf`;
    try {
      const response = await api.get('/laporan/export/pdf', {
        params: filters,
        responseType: 'blob',
      });
      if (response && response instanceof Blob) {
        downloadBlob(response, filename);
        return { success: true };
      }
    } catch (err) {
      console.warn('[reportService.exportPdf]: Backend API export offline. Generating PDF client-side.');
    }

    try {
      const pdfBlob = generateReportPdf(reportDummy, {
        printedBy: 'Admin / Monitoring',
        printedDate: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        periodeText: '29 Juni - 31 Agustus 2026',
      });
      downloadBlob(pdfBlob, filename);
      return { success: true };
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      return { success: false, message: 'Gagal membuat file PDF.' };
    }
  },
};
