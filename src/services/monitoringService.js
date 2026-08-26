import api from './api';
import { monitoringDummy } from '../data/monitoringDummy';

/**
 * Monitoring Service Layer (API-First with local dummy fallback)
 */
export const monitoringService = {
  /**
   * Get Dashboard metrics and history
   */
  async getDashboard(search = '', page = 1) {
    try {
      const res = await api.get('/dashboard', { params: { search, page } });
      if (res && res.success) {
        return {
          success: true,
          metrics: res.metrics || {
            totalPeserta: res.total_peserta || 50,
            pesertaHadir: res.peserta_hadir || 43,
            pesertaWFH: res.peserta_wfh || 5,
            izinSakit: res.izin_sakit || 2,
          },
          unattendedList: res.unattendedList || monitoringDummy.unattendedList,
          activitySummary: res.activitySummary || monitoringDummy.todayActivity,
          historyList: res.historyList || monitoringDummy.attendanceHistory,
          total: res.total || 50,
          lastPage: res.lastPage || 1,
        };
      }
    } catch (err) {
      console.warn('[monitoringService.getDashboard]: Falling back to local dataset.');
    }

    // Local Fallback
    let history = [...monitoringDummy.attendanceHistory];
    let unattended = [...monitoringDummy.unattendedList];

    if (search) {
      const term = search.toLowerCase();
      history = history.filter(
        (h) =>
          h.name.toLowerCase().includes(term) ||
          h.division.toLowerCase().includes(term) ||
          h.type.toLowerCase().includes(term) ||
          h.status.toLowerCase().includes(term)
      );
      unattended = unattended.filter(
        (u) => u.name.toLowerCase().includes(term) || u.division.toLowerCase().includes(term)
      );
    }

    return {
      success: true,
      metrics: monitoringDummy.metrics,
      unattendedList: unattended,
      activitySummary: monitoringDummy.todayActivity,
      historyList: history,
      total: history.length,
      lastPage: Math.max(1, Math.ceil(history.length / 5)),
    };
  },

  /**
   * Get Account Confirmations
   */
  async getAccountConfirmations(search = '', status = 'all') {
    try {
      const res = await api.get('/verifications', { params: { search, status } });
      if (res && res.success) {
        return {
          success: true,
          confirmations: res.confirmations || res.data || monitoringDummy.accountConfirmations,
          total: res.total || 0,
          lastPage: res.last_page || 1,
        };
      }
    } catch (err) {
      console.warn('[monitoringService.getAccountConfirmations]: Falling back to local dataset.');
    }

    let list = [...monitoringDummy.accountConfirmations];
    if (status !== 'all') {
      list = list.filter((i) => i.status === status);
    }
    if (search) {
      const term = search.toLowerCase();
      list = list.filter(
        (i) =>
          i.name.toLowerCase().includes(term) ||
          i.university.toLowerCase().includes(term) ||
          i.division.toLowerCase().includes(term)
      );
    }
    return {
      success: true,
      confirmations: list,
      total: list.length,
      lastPage: 1,
    };
  },

  /**
   * Get Leave Requests
   */
  async getLeaveRequests(search = '', status = 'all') {
    try {
      const res = await api.get('/pengajuan', { params: { search, status } });
      if (res && res.success) {
        return {
          success: true,
          requests: res.requests || res.data || monitoringDummy.dummyKonfirmasiIzin,
          total: res.total_data || res.total || 0,
          lastPage: res.total_page || 1,
        };
      }
    } catch (err) {
      console.warn('[monitoringService.getLeaveRequests]: Falling back to local dataset.');
    }

    let list = [...(monitoringDummy.dummyKonfirmasiIzin || monitoringDummy.leaveRequests)];
    if (status !== 'all') {
      list = list.filter((i) => (i.status || '').toLowerCase() === status.toLowerCase());
    }
    if (search) {
      const term = search.toLowerCase();
      list = list.filter(
        (i) =>
          (i.nama || i.name || '').toLowerCase().includes(term) ||
          (i.universitas || i.university || '').toLowerCase().includes(term) ||
          (i.prodi || '').toLowerCase().includes(term)
      );
    }
    return {
      success: true,
      requests: list,
      total: list.length,
      lastPage: 1,
    };
  },

  /**
   * Get Participants List
   */
  async getParticipants(search = '', status = 'all', division = 'all', page = 1, limit = 10) {
    try {
      const res = await api.get('/peserta', { params: { search, status, division, page, limit } });
      if (res && res.success) {
        return {
          success: true,
          participants: res.participants || res.data || monitoringDummy.participants,
          total: res.total_data || res.total || 0,
          lastPage: res.total_page || res.last_page || 1,
        };
      }
    } catch (err) {
      console.warn('[monitoringService.getParticipants]: Falling back to local dataset.');
    }

    let list = [...monitoringDummy.participants];
    if (status !== 'all') {
      list = list.filter((p) => p.status === status);
    }
    if (division !== 'all') {
      list = list.filter((p) => p.division === division);
    }
    if (search) {
      const term = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.university.toLowerCase().includes(term) ||
          p.division.toLowerCase().includes(term)
      );
    }
    return {
      success: true,
      participants: list,
      total: list.length,
      lastPage: 1,
    };
  },

  /**
   * Get Reports Data
   */
  async getReports(search = '', page = 1, limit = 10) {
    try {
      const res = await api.get('/laporan', { params: { search, page, limit } });
      if (res && res.success) {
        return {
          success: true,
          reports: res.reports || res.data || monitoringDummy.reportsData,
          total: res.total_data || res.total || 0,
          lastPage: res.total_page || res.last_page || 1,
        };
      }
    } catch (err) {
      console.warn('[monitoringService.getReports]: Falling back to local dataset.');
    }

    let list = [...monitoringDummy.reportsData];
    if (search) {
      const term = search.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(term) ||
          r.university.toLowerCase().includes(term) ||
          r.division.toLowerCase().includes(term)
      );
    }
    return {
      success: true,
      reports: list,
      total: list.length,
      lastPage: 1,
    };
  },
};
