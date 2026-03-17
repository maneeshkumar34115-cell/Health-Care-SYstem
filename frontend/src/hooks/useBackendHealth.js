import { useState, useEffect, useRef, useCallback } from 'react';
import api from '../lib/api';

const POLL_INTERVAL_OK = 15000;   // 15s when backend is up
const POLL_INTERVAL_DOWN = 5000;  // 5s when backend is down (faster retries)

/**
 * Hook that pings /health every N seconds and tracks backend status.
 * Returns { isBackendUp, lastChecked, checkNow }
 */
export default function useBackendHealth() {
  const [isBackendUp, setIsBackendUp] = useState(true);
  const [lastChecked, setLastChecked] = useState(null);
  const timerRef = useRef(null);

  const checkHealth = useCallback(async () => {
    try {
      await api.get('/api/health', {
        timeout: 5000,          // shorter timeout for health checks
        __retryCount: 999,      // skip retry interceptor for health pings
      });
      if (!isBackendUp) console.log('✅ [Health] Backend is back online');
      setIsBackendUp(true);
    } catch {
      if (isBackendUp) console.warn('⚠️ [Health] Backend appears to be offline');
      setIsBackendUp(false);
    }
    setLastChecked(new Date());
  }, [isBackendUp]);

  useEffect(() => {
    // Initial check
    checkHealth();

    const startPolling = () => {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(
        checkHealth,
        isBackendUp ? POLL_INTERVAL_OK : POLL_INTERVAL_DOWN
      );
    };

    startPolling();
    return () => clearInterval(timerRef.current);
  }, [isBackendUp, checkHealth]);

  return { isBackendUp, lastChecked, checkNow: checkHealth };
}
