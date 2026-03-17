/**
 * Centralized API module with retry logic, timeout, and error handling.
 * ALL pages should import `api` from this file instead of raw axios.
 */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// --- Shared axios instance ---
const api = axios.create({
  baseURL: '',
  timeout: 30000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// --- Retry interceptor with exponential backoff ---
const MAX_RETRIES = 3;
const RETRY_DELAY_BASE = 1000;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    if (!config) return Promise.reject(error);

    config.__retryCount = config.__retryCount || 0;

    const isRetryable =
      !error.response ||
      error.code === 'ECONNABORTED' ||
      error.response?.status === 502 ||
      error.response?.status === 503 ||
      error.response?.status === 504;

    if (isRetryable && config.__retryCount < MAX_RETRIES) {
      config.__retryCount += 1;
      const delay = RETRY_DELAY_BASE * Math.pow(2, config.__retryCount - 1);
      console.warn(
        `🔄 [API] Retry ${config.__retryCount}/${MAX_RETRIES} for ${config.method?.toUpperCase()} ${config.url} after ${delay}ms`
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
      return api(config);
    }

    // Map to user-friendly error messages
    if (!error.response) {
      if (error.code === 'ERR_NETWORK') {
        error.friendlyMessage =
          'Cannot reach the server. Please ensure the backend is running on port 5000.';
      } else {
        error.friendlyMessage =
          'Network error. Please check your internet connection.';
      }
    } else if (
      error.code === 'ECONNABORTED' ||
      error.message?.includes('timeout')
    ) {
      error.friendlyMessage =
        'Request timed out. The server might be overloaded.';
    } else if ([502, 503, 504].includes(error.response?.status)) {
      error.friendlyMessage =
        'Backend service is temporarily unavailable. Retrying...';
    } else if (error.response?.status === 500) {
      error.friendlyMessage =
        'Internal server error. Please try again later.';
    }

    console.error(
      `❌ [API] ${config.method?.toUpperCase()} ${config.url} failed:`,
      error.friendlyMessage || error.message
    );

    return Promise.reject(error);
  }
);

export default api;
