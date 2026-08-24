/**
 * Format account status string from database into standard UI label and CSS badge classes
 * @param {string} status - 'pending', 'verified', 'active', 'approved', 'rejected'
 * @returns {Object} { label: string, badgeClass: string }
 */
export function formatAccountStatus(status = '') {
  const normalized = (status || '').toLowerCase();

  switch (normalized) {
    case 'pending':
      return {
        label: 'Belum divalidasi',
        badgeClass: 'bg-[#FEFCBF] text-[#744210] border border-[#F6E05E]/40',
      };
    case 'verified':
    case 'active':
    case 'approved':
      return {
        label: 'Divalidasi',
        badgeClass: 'bg-[#C6F6D5] text-[#22543D] border border-[#9AE6B4]/40',
      };
    case 'rejected':
      return {
        label: 'Ditolak',
        badgeClass: 'bg-[#FED7D7] text-[#742A2A] border border-[#FEB2B2]/40',
      };
    default:
      return {
        label: status || 'Belum divalidasi',
        badgeClass: 'bg-slate-100 text-slate-700 border border-slate-300',
      };
  }
}
