import { monitoringDummy } from '../data/monitoringDummy';

/**
 * Monitoring Service Layer
 * Returns dummy data locally from src/data/monitoringDummy.js.
 * Structured asynchronously so that switching to real API in the future
 * only requires changing `monitoringDummy.metrics` to `await fetch('/api/dashboard')`.
 */
export const monitoringService = {
  /**
   * Get Dashboard metrics and history
   */
  async getDashboard(search = '', page = 1) {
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

    return Promise.resolve({
      success: true,
      metrics: monitoringDummy.metrics,
      unattendedList: unattended,
      activitySummary: monitoringDummy.todayActivity,
      historyList: history,
      total: history.length,
      lastPage: Math.max(1, Math.ceil(history.length / 5)),
    });
  },

  /**
   * Get Account Confirmations
   */
  async getAccountConfirmations(search = '', status = 'all') {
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
    return Promise.resolve({
      success: true,
      confirmations: list,
      total: list.length,
      lastPage: 1,
    });
  },

  /**
   * Get Leave Requests
   */
  async getLeaveRequests(search = '', status = 'all') {
    let list = [...monitoringDummy.leaveRequests];
    if (status !== 'all') {
      list = list.filter((i) => i.status === status);
    }
    if (search) {
      const term = search.toLowerCase();
      list = list.filter(
        (i) =>
          i.name.toLowerCase().includes(term) ||
          i.division.toLowerCase().includes(term) ||
          i.university.toLowerCase().includes(term)
      );
    }
    return Promise.resolve({
      success: true,
      requests: list,
      total: list.length,
      lastPage: 1,
    });
  },

  /**
   * Get Participants List
   */
  async getParticipants(search = '', status = 'all', division = 'all') {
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
    return Promise.resolve({
      success: true,
      participants: list,
      total: list.length,
      lastPage: 1,
    });
  },

  /**
   * Get Reports Data
   */
  async getReports(search = '') {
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
    return Promise.resolve({
      success: true,
      reports: list,
      total: list.length,
      lastPage: 1,
    });
  },
};
