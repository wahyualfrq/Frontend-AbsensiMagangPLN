/**
 * Pure Local Dummy Authentication Helper for SIMAGANG Monitoring Role
 * Does NOT call any backend API endpoints (/api/login).
 */
export const monitoringAuth = {
  /**
   * Authenticates Monitoring user locally
   * @param {string} email
   * @param {string} password
   * @returns {{ success: boolean, role?: string, user?: object, message?: string }}
   */
  login(email, password) {
    const trimmedEmail = (email || '').trim().toLowerCase();
    const trimmedPassword = (password || '').trim();

    if (!trimmedEmail || !trimmedPassword) {
      return { success: false, message: 'Email dan password wajib diisi.' };
    }

    // Check Monitoring Role Credentials
    if (
      (trimmedEmail === 'monitoring@pln.ac.id' || trimmedEmail === 'monitoring@pln.co.id') &&
      trimmedPassword === 'password'
    ) {
      const userObj = {
        id: 2,
        email: trimmedEmail,
        role: 'monitoring',
        name: 'Monitoring PLN',
      };
      
      this.setSession(userObj, 'monitoring_local_token');
      return { success: true, role: 'monitoring', user: userObj };
    }

    // Check Administrator Role Credentials
    if (
      (trimmedEmail === 'admin@pln.co.id' || trimmedEmail === 'admin@pln.com') &&
      trimmedPassword === 'password'
    ) {
      const userObj = {
        id: 1,
        email: trimmedEmail,
        role: 'admin',
        name: 'Administrator PLN',
      };

      this.setSession(userObj, 'admin_local_token');
      return { success: true, role: 'admin', user: userObj };
    }

    return { success: false, message: 'Email atau password salah' };
  },

  /**
   * Saves authenticated user session and role to localStorage
   */
  setSession(userObj, token = '') {
    localStorage.setItem('user', JSON.stringify(userObj));
    localStorage.setItem('user_email', userObj.email || '');
    localStorage.setItem('user_role', userObj.role || 'guest');
    localStorage.setItem('auth_token', token || 'monitoring_active_token');
  },

  /**
   * Clears all authentication sessions on logout
   */
  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_role');
    localStorage.removeItem('auth_token');
    sessionStorage.clear();
  },

  /**
   * Retrieves current authenticated user object
   */
  getCurrentUser() {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  },

  /**
   * Retrieves active user role
   */
  getUserRole() {
    return localStorage.getItem('user_role') || 'guest';
  },

  /**
   * Checks if user is authenticated
   */
  isAuthenticated() {
    return Boolean(localStorage.getItem('auth_token') && localStorage.getItem('user_role'));
  },
};
