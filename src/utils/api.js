/**
 * API Service for making HTTP requests
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiService {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    let token = null;

    try {
      const storedAuth = localStorage.getItem('tinyjoy_auth');
      token = storedAuth ? JSON.parse(storedAuth).token : null;
    } catch {
      token = null;
    }

    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };

    const finalOptions = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, finalOptions);
      const jsonData = await response.json().catch(() => null);

      if (!response.ok) {
        const message = jsonData?.message || jsonData?.error || `HTTP Error: ${response.status}`;
        return { success: false, error: message, data: jsonData };
      }

      // If the backend returns { success, data }, unwrap it
      if (jsonData?.success !== undefined && jsonData?.data !== undefined) {
        return { success: jsonData.success, data: jsonData.data };
      }

      return { success: true, data: jsonData };
    } catch (error) {
      console.error('API Request Error:', error);
      return { success: false, error: error.message };
    }
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  post(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  put(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }
}

export default new ApiService();
