import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Generates a clean A4 Landscape PDF Blob for Admin Laporan Peserta Magang PLN
 * @param {Array} records - Full list of filtered participant records
 * @param {Object} metadata - Optional metadata (printedBy, printedDate, periodeText)
 * @returns {Blob} Binary PDF Blob
 */
export function generateReportPdf(records = [], metadata = {}) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 297mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 210mm
  const marginX = 14;

  const now = new Date();
  const dateFormatted = metadata.printedDate || now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const timeFormatted = metadata.printedTime || now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
  const periode = metadata.periodeText || '29 Juni - 30 Agustus 2026';

  // 1. Draw Header
  const drawHeader = () => {
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(0, 59, 101); // PLN Dark Navy #003B65
    doc.text('⚡ PLN', marginX, 15);

    doc.setFontSize(9);
    doc.setFont('Helvetica', 'bold');
    doc.setTextColor(71, 85, 105);
    doc.text('PT PLN (Persero) UID S2JB', marginX, 20);

    // Center Title
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(0, 59, 101);
    doc.text('LAPORAN PESERTA MAGANG PLN', pageWidth / 2, 15, { align: 'center' });

    doc.setFontSize(10);
    doc.text('PT PLN (Persero) UID S2JB', pageWidth / 2, 20, { align: 'center' });

    // Right Meta
    doc.setFontSize(8);
    doc.setFont('Helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text('Dicetak oleh : Admin', pageWidth - marginX, 15, { align: 'right' });
    doc.text(`Tanggal Cetak : ${dateFormatted} ${timeFormatted}`, pageWidth - marginX, 20, { align: 'right' });

    // Separator line
    doc.setDrawColor(0, 59, 101);
    doc.setLineWidth(0.6);
    doc.line(marginX, 23, pageWidth - marginX, 23);
  };

  drawHeader();

  // 2. Summary Info
  doc.setFontSize(9);
  doc.setFont('Helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text(`👥 Total Peserta  : ${records.length} peserta`, marginX, 29);
  doc.text(`📅 Periode         : ${periode}`, marginX, 34);
  doc.text(`💾 Dicetak         : ${dateFormatted}, ${timeFormatted}`, marginX, 39);

  // 3. Prepare Table Data
  const tableHeaders = [
    ['No', 'Nama', 'Instansi / Universitas', 'Divisi', 'Mentor', 'Periode', 'Hadir', 'Izin', 'Sakit', 'Alpa', 'Status'],
  ];

  let grandHadir = 0;
  let grandIzin = 0;
  let grandSakit = 0;
  let grandAlpa = 0;

  const tableBody = records.map((p, idx) => {
    const hadir = p.hadir_count || 0;
    const izin = p.izin_count || 0;
    const sakit = p.sakit_count || 0;
    const alpa = p.alpa_count || 0;

    grandHadir += hadir;
    grandIzin += izin;
    grandSakit += sakit;
    grandAlpa += alpa;

    const isFinished = p.status === 'finished';
    const statusLabel = isFinished ? 'Selesai' : 'Aktif';

    return [
      idx + 1,
      p.name || '-',
      p.university || '-',
      p.division || '-',
      p.mentor_name || '-',
      p.date_range || `${p.start_date || ''} - ${p.end_date || ''}`,
      hadir,
      izin,
      sakit,
      alpa,
      statusLabel,
    ];
  });

  // 4. Render Main Table
  autoTable(doc, {
    startY: 43,
    head: tableHeaders,
    body: tableBody,
    theme: 'grid',
    headStyles: {
      fillColor: [0, 59, 101], // #003B65
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      halign: 'center',
      valign: 'middle',
    },
    bodyStyles: {
      fontSize: 7.5,
      textColor: [30, 41, 59],
      valign: 'middle',
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 10 },
      1: { fontStyle: 'bold', cellWidth: 42 },
      2: { cellWidth: 52 },
      3: { cellWidth: 28 },
      4: { cellWidth: 35 },
      5: { halign: 'center', cellWidth: 38 },
      6: { halign: 'center', fontStyle: 'bold', cellWidth: 13 },
      7: { halign: 'center', fontStyle: 'bold', cellWidth: 12 },
      8: { halign: 'center', fontStyle: 'bold', cellWidth: 12 },
      9: { halign: 'center', fontStyle: 'bold', cellWidth: 12 },
      10: { halign: 'center', fontStyle: 'bold', cellWidth: 15 },
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 10) {
        if (data.cell.raw === 'Selesai') {
          data.cell.styles.textColor = [67, 56, 202]; // Indigo #4338CA
        } else {
          data.cell.styles.textColor = [22, 163, 74]; // Green #16A34A
        }
      }
      if (data.section === 'body' && data.column.index === 9 && Number(data.cell.raw) > 0) {
        data.cell.styles.textColor = [217, 48, 37]; // Red
      }
    },
    margin: { left: marginX, right: marginX, bottom: 25 },
  });

  let finalY = doc.lastAutoTable.finalY + 8;

  // Check if signature section fits on current page
  if (finalY + 45 > pageHeight - 15) {
    doc.addPage();
    drawHeader();
    finalY = 30;
  }

  // 5. Render Ringkasan Kehadiran Box (Bottom Left)
  autoTable(doc, {
    startY: finalY,
    margin: { left: marginX },
    tableWidth: 135,
    head: [['RINGKASAN KEHADIRAN', '', '', '', '']],
    body: [
      ['Total Peserta', 'Total Hadir', 'Total Izin', 'Total Sakit', 'Total Alpa'],
      [records.length, grandHadir, grandIzin, grandSakit, grandAlpa],
    ],
    theme: 'grid',
    headStyles: {
      fillColor: [226, 232, 240], // Light gray #E2E8F0
      textColor: [0, 59, 101],
      fontStyle: 'bold',
      fontSize: 8.5,
      halign: 'left',
    },
    bodyStyles: {
      fontSize: 8,
      halign: 'center',
      valign: 'middle',
    },
    didParseCell: (data) => {
      if (data.row.index === 0) {
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.textColor = [100, 116, 139];
        data.cell.styles.fontSize = 7;
      }
      if (data.row.index === 1) {
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.textColor = [0, 59, 101];
        data.cell.styles.fontSize = 11;
      }
    },
  });

  // Merge the header row of Ringkasan Kehadiran
  // 6. Render Signature Block (Bottom Right)
  const sigX = pageWidth - marginX - 75;
  doc.setFontSize(8.5);
  doc.setFont('Helvetica', 'normal');
  doc.setTextColor(30, 41, 59);

  doc.text(`Palembang, ${dateFormatted}`, sigX, finalY + 4);
  doc.text('Mengetahui,', sigX, finalY + 9);
  doc.setFont('Helvetica', 'bold');
  doc.text('Pembimbing / Penanggung Jawab', sigX, finalY + 14);
  doc.text('PT PLN (Persero) UID S2JB', sigX, finalY + 18);

  doc.text('( __________________________ )', sigX, finalY + 33);
  doc.setFont('Helvetica', 'normal');
  doc.text('Nama : __________________________', sigX, finalY + 38);
  doc.text('NIP    : __________________________', sigX, finalY + 43);

  // 7. Render Footer and Page Numbers
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(0, 59, 101);
    doc.setLineWidth(0.4);
    doc.line(marginX, pageHeight - 12, pageWidth - marginX, pageHeight - 12);

    doc.setFontSize(8);
    doc.setFont('Helvetica', 'bold');
    doc.setTextColor(71, 85, 105);
    doc.text('PT PLN (Persero) UID S2JB', marginX, pageHeight - 7);
    doc.text('Laporan Peserta Magang', pageWidth / 2, pageHeight - 7, { align: 'center' });
    doc.text(`Halaman ${i} dari ${totalPages}`, pageWidth - marginX, pageHeight - 7, { align: 'right' });
  }

  // Return binary PDF Blob directly
  return doc.output('blob');
}
