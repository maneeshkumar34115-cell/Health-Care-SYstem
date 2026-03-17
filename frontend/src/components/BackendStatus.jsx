import { WifiOff, RefreshCw } from 'lucide-react';
import useBackendHealth from '../hooks/useBackendHealth';

/**
 * A top-of-screen banner shown only when the backend is offline.
 * Auto-hides when the backend comes back online.
 */
export default function BackendStatus() {
  const { isBackendUp, checkNow } = useBackendHealth();

  if (isBackendUp) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2.5 flex items-center justify-center gap-3 shadow-lg animate-slide-down text-sm font-medium">
      <WifiOff className="w-4 h-4 animate-pulse" />
      <span>Backend server is offline. Attempting to reconnect...</span>
      <button
        onClick={checkNow}
        className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
      >
        <RefreshCw className="w-3 h-3" /> Retry Now
      </button>
    </div>
  );
}
