const BASE_URL = 'http://localhost:8085';

/**
 * Core API request handler. Automatically handles setting the token,
 * stringifying JSON request bodies, and parsing JSON responses.
 */
async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const isMultipart = options.body instanceof FormData;

  const headers = {
    ...(isMultipart ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const config = {
    ...options,
    headers,
  };

  if (options.body && !isMultipart && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  if (response.status === 401 || response.status === 403) {
    // If unauthorized, clear token and return an authentication error status
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('auth-status-changed'));
    throw new Error('Authentication required');
  }

  const result = await response.json().catch(() => ({}));
  
  if (!response.ok) {
    throw new Error(result.message || `Request failed with status ${response.status}`);
  }

  return result;
}

export const api = {
  // Authentication
  register: async (fullName, email, password) => {
    const res = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: { fullName, email, password },
    });
    if (res.success && res.data?.token) {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify({ fullName, email }));
      window.dispatchEvent(new Event('auth-status-changed'));
    }
    return res;
  },

  login: async (email, password) => {
    const res = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    if (res.success && res.data?.token) {
      localStorage.setItem('token', res.data.token);
      // Backend auth might return fullName or just user details. If user details exist, we cache them.
      localStorage.setItem('user', JSON.stringify({ email, fullName: res.data.fullName || email }));
      window.dispatchEvent(new Event('auth-status-changed'));
    }
    return res;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('auth-status-changed'));
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  },

  // Generic REST methods
  get: (endpoint) => apiRequest(endpoint, { method: 'GET' }),
  post: (endpoint, body) => apiRequest(endpoint, { method: 'POST', body }),
  put: (endpoint, body) => apiRequest(endpoint, { method: 'PUT', body }),
  delete: (endpoint) => apiRequest(endpoint, { method: 'DELETE' }),
};
