/**
 * Authentication Service for SIMAGANG Roles (Admin, Monitoring, Mentor, Participant)
 */
export const authService = {
  /**
   * Authenticates user against API or fallback credentials
   * @param {string} email
   * @param {string} password
   * @returns {Promise<{success: boolean, role?: string, user?: object, message?: string}>}
   */
  async login(email, password) {
    const trimmedEmail = (email || '').trim().toLowerCase();
    const trimmedPassword = (password || '').trim();

    if (!trimmedEmail || !trimmedPassword) {
      return { success: false, message: 'Email dan password wajib diisi.' };
    }

    try {
      // 1. Backend API Call
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email: trimmedEmail, password: trimmedPassword }),
      });

      if (response.ok) {
        const data = await response.json();
        const role = data.role || data.user?.role || (trimmedEmail.includes('monitoring') ? 'monitoring' : 'admin');
        const userObj = data.user || { id: data.id || 1, email: trimmedEmail, role, name: data.name || (role === 'monitoring' ? 'Monitoring PLN' : 'Administrator PLN') };

        this.setSession(userObj, data.token || 'auth_token_active');
        return { success: true, role, user: userObj };
      }
    } catch (err) {
      // Fallthrough to client verification
    }

    // 2. Client-side Authentication Fallback
    return new Promise((resolve) => {
      setTimeout(() => {
        // Check Monitoring Role Credentials
        if (
          (trimmedEmail === 'monitoring@pln.ac.id' || trimmedEmail === 'monitoring@pln.co.id') &&
          trimmedPassword === 'password'
        ) {
          const userObj = { id: 2, email: trimmedEmail, role: 'monitoring', name: 'Monitoring PLN' };
          this.setSession(userObj, 'monitoring_token_active');
          resolve({ success: true, role: 'monitoring', user: userObj });
          return;
        }

        // Check Administrator Role Credentials
        if (
          (trimmedEmail === 'admin@pln.co.id' || trimmedEmail === 'admin@pln.com') &&
          trimmedPassword === 'password'
        ) {
          const userObj = { id: 1, email: trimmedEmail, role: 'admin', name: 'Administrator PLN' };
          this.setSession(userObj, 'admin_token_active');
          resolve({ success: true, role: 'admin', user: userObj });
          return;
        }

        // Check Mentor Credentials
        if (trimmedEmail.includes('mentor') && trimmedPassword === 'password') {
          const userObj = { id: 3, email: trimmedEmail, role: 'mentor', name: 'Pembimbing / Mentor PLN' };
          this.setSession(userObj, 'mentor_token_active');
          resolve({ success: true, role: 'mentor', user: userObj });
          return;
        }

        resolve({ success: false, message: 'Email atau password salah.' });
      }, 500);
    });
  },

  /**
   * Saves authenticated user session and role to localStorage
   */
  setSession(userObj, token = '') {
    localStorage.setItem('user', JSON.stringify(userObj));
    localStorage.setItem('user_email', userObj.email || '');
    localStorage.setItem('user_role', userObj.role || 'guest');
    localStorage.setItem('auth_token', token || 'active_token');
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
   * Retrieves active user object from session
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
   * Checks if user is currently authenticated
   */
  isAuthenticated() {
    return Boolean(localStorage.getItem('auth_token') && localStorage.getItem('user_role'));
  },
};
