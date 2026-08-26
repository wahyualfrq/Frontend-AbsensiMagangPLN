/**
 * Generates an Excel CSV/HTML formatted Blob with PLN Header styling
 * @param {Array} records - Filtered participant records
 * @param {Object} metadata - Metadata info
 * @returns {Blob} Excel compatible Blob file
 */
export function generateReportExcel(records = [], metadata = {}) {
  const now = new Date();
  const dateFormatted = metadata.printedDate || now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const periode = metadata.periodeText || '29 Juni - 31 Agustus 2026';

  let htmlContent = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <!--[if gte mso 9]>
      <xml>
        <x:ExcelWorkbook>
          <x:ExcelWorksheets>
            <x:ExcelWorksheet>
              <x:Name>Laporan Peserta Magang</x:Name>
              <x:WorksheetOptions>
                <x:DisplayGridlines/>
              </x:WorksheetOptions>
            </x:ExcelWorksheet>
          </x:ExcelWorksheets>
        </x:ExcelWorkbook>
      </xml>
      <![endif]-->
      <style>
        table { border-collapse: collapse; width: 100%; font-family: Arial, sans-serif; font-size: 11px; }
        .title { font-size: 16px; font-weight: bold; color: #003B65; }
        .subtitle { font-size: 12px; font-weight: bold; color: #106386; }
        .meta { font-size: 10px; color: #475569; }
        th { background-color: #00A2E9; color: #ffffff; font-weight: bold; text-align: center; border: 1px solid #0089C7; padding: 8px; }
        td { border: 1px solid #cbd5e1; padding: 6px; }
        .center { text-align: center; }
        .bold { font-weight: bold; }
      </style>
    </head>
    <body>
      <table>
        <tr><td colSpan="11" class="title">LAPORAN PESERTA MAGANG PLN</td></tr>
        <tr><td colSpan="11" class="subtitle">PT PLN (Persero) UID S2JB</td></tr>
        <tr><td colSpan="11" class="meta">Total Peserta: ${records.length} Peserta | Periode: ${periode} | Tanggal Cetak: ${dateFormatted}</td></tr>
        <tr></tr>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Universitas</th>
            <th>Divisi</th>
            <th>Mentor</th>
            <th>Periode</th>
            <th>Hadir</th>
            <th>Izin</th>
            <th>Sakit</th>
            <th>Alpa</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
  `;

  records.forEach((r, idx) => {
    htmlContent += `
      <tr>
        <td class="center">${idx + 1}</td>
        <td class="bold">${r.nama || r.name || '-'}</td>
        <td>${r.universitas || r.university || '-'}</td>
        <td>${r.divisi || r.division || '-'}</td>
        <td>${r.mentor || r.mentor_name || '-'}</td>
        <td class="center">${r.periode || r.date_range || '-'}</td>
        <td class="center bold">${r.hadir ?? r.hadir_count ?? 0}</td>
        <td class="center bold">${r.izin ?? r.izin_count ?? 0}</td>
        <td class="center bold">${r.sakit ?? r.sakit_count ?? 0}</td>
        <td class="center bold">${r.alpa ?? r.alpa_count ?? 0}</td>
        <td class="center bold">${r.status || 'Aktif'}</td>
      </tr>
    `;
  });

  htmlContent += `
        </tbody>
      </table>
    </body>
    </html>
  `;

  return new Blob(['\uFEFF' + htmlContent], { type: 'application/vnd.ms-excel;charset=utf-8' });
}
