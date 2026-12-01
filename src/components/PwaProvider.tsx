'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, CloudUpload, RefreshCw, WifiOff } from 'lucide-react';
import {
  flushOfflineQueue,
  getPendingQueueCount,
  OFFLINE_QUEUE_EVENT,
} from '@/lib/offline-sync';

export function PwaProvider() {
  const [isOnline, setIsOnline] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);
  const [syncing, setSyncing] = useState(false);
  const [justSynced, setJustSynced] = useState(0);
  const [updateWaiting, setUpdateWaiting] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    // Register Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then((reg) => {
          if (reg.waiting) setUpdateWaiting(reg.waiting);
          reg.addEventListener('updatefound', () => {
            const installing = reg.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                setUpdateWaiting(installing);
              }
            });
          });
        })
        .catch(() => {
          // Ignore registration errors in unsupported contexts
        });
    }

    const refreshCount = async () => {
      const count = await getPendingQueueCount();
      setPendingCount(count);
    };

    const runSync = async () => {
      if (!navigator.onLine) return;
      const count = await getPendingQueueCount();
      if (count === 0) return;
      setSyncing(true);
      try {
        const result = await flushOfflineQueue();
        setPendingCount(result.remaining);
        if (result.synced > 0) {
          setJustSynced(result.synced);
          setTimeout(() => setJustSynced(0), 4000);
        }
      } finally {
        setSyncing(false);
      }
    };

    refreshCount().then(() => {
      if (navigator.onLine) runSync();
    });

    const onOnline = () => {
      setIsOnline(true);
      runSync();
    };
    const onOffline = () => {
      setIsOnline(false);
      refreshCount();
    };
    const onQueueChanged = () => {
      refreshCount();
    };

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener(OFFLINE_QUEUE_EVENT, onQueueChanged);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener(OFFLINE_QUEUE_EVENT, onQueueChanged);
    };
  }, []);

  const handleManualSync = async () => {
    if (syncing || !isOnline) return;
    setSyncing(true);
    try {
      const result = await flushOfflineQueue();
      setPendingCount(result.remaining);
      if (result.synced > 0) {
        setJustSynced(result.synced);
        setTimeout(() => setJustSynced(0), 4000);
      }
    } finally {
      setSyncing(false);
    }
  };

  const applyUpdate = () => {
    if (!updateWaiting) return;
    updateWaiting.postMessage({ type: 'SKIP_WAITING' });
    window.location.reload();
  };

  if (isOnline && pendingCount === 0 && justSynced === 0 && !updateWaiting) {
    return null;
  }

  return (
    <div className="border-b border-stone-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          {!isOnline && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800">
              <WifiOff className="h-3.5 w-3.5 text-amber-600" />
              Đang ngoại tuyến — bài đã tải vẫn học bình thường, tiến độ tự lưu vào máy.
            </span>
          )}

          {pendingCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-900">
              <CloudUpload className="h-3.5 w-3.5" />
              {pendingCount} lượt ôn chờ đồng bộ
            </span>
          )}

          {justSynced > 0 && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Đã đồng bộ {justSynced} lượt ôn lên MongoDB!
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isOnline && pendingCount > 0 && (
            <button
              type="button"
              onClick={handleManualSync}
              disabled={syncing}
              className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-2.5 py-1 font-semibold text-white hover:bg-stone-800 disabled:opacity-60"
            >
              <RefreshCw className={`h-3 w-3 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Đang đồng bộ...' : 'Đồng bộ ngay'}
            </button>
          )}

          {updateWaiting && (
            <button
              type="button"
              onClick={applyUpdate}
              className="inline-flex items-center gap-1 rounded-lg bg-[#c83e2b] px-2.5 py-1 font-semibold text-white hover:bg-rose-700"
            >
              <RefreshCw className="h-3 w-3" />
              Cập nhật bản mới
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
