/**
 * Browser Programmatic Blob File Downloader Utility
 * @param {Blob} blob - The file Blob to download
 * @param {string} filename - Desired filename (e.g. Laporan_Peserta_Magang_PLN_2026-08-24.pdf)
 */
export function downloadBlob(blob, filename) {
  if (!blob || !(blob instanceof Blob)) {
    console.error('Invalid Blob instance passed to downloadBlob');
    return;
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadFile(blob, filename) {
  return downloadBlob(blob, filename);
}
