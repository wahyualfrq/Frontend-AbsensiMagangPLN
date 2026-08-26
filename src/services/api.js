/**
 * Centralized API Client Wrapper using Native Fetch for SIMAGANG Frontend
 */
const BASE_URL = '/api';

async function request(endpoint, options = {}) {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const token = localStorage.getItem('auth_token');
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  if (options.params) {
    const queryParams = new URLSearchParams();
    Object.entries(options.params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        queryParams.append(key, val);
      }
    });
    const queryString = queryParams.toString();
    if (queryString) {
      const separator = url.includes('?') ? '&' : '?';
      endpoint = `${url}${separator}${queryString}`;
    }
  }

  try {
    const response = await fetch(url, config);

    if (options.responseType === 'blob') {
      if (response.ok) {
        return await response.blob();
      }
      throw new Error(`HTTP Error: ${response.status}`);
    }

    if (!response.ok) {
      console.warn(`[API Response Notice]: Endpoint ${url} returned status ${response.status}`);
    }

    const data = await response.json().catch(() => ({}));
    return data;
  } catch (err) {
    console.error(`[API Service Error] ${url}:`, err?.message || err);
    throw err;
  }
}

export const api = {
  get(endpoint, options = {}) {
    return request(endpoint, { ...options, method: 'GET' });
  },

  post(endpoint, body = {}, options = {}) {
    return request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  put(endpoint, body = {}, options = {}) {
    return request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    });
  },

  delete(endpoint, options = {}) {
    return request(endpoint, { ...options, method: 'DELETE' });
  },
};

export default api;
