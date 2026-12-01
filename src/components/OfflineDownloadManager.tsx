'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, CloudDownload, HardDrive, Loader2, Trash2 } from 'lucide-react';

interface OfflineDownloadManagerProps {
  n5LessonIds: string[];
  n4LessonIds: string[];
  topicSlugs: string[];
}

export function OfflineDownloadManager({
  n5LessonIds,
  n4LessonIds,
  topicSlugs,
}: OfflineDownloadManagerProps) {
  const [swReady, setSwReady] = useState(false);
  const [cachedLessons, setCachedLessons] = useState(0);
  const [cachedTotal, setCachedTotal] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0, failed: 0 });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    const requestStats = async () => {
      const reg = await navigator.serviceWorker.ready;
      setSwReady(true);
      reg.active?.postMessage({ type: 'GET_CACHE_STATS' });
    };

    requestStats().catch(() => {});

    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'CACHE_STATS') {
        setCachedLessons(data.lessonPages ?? 0);
        setCachedTotal(data.totalPages ?? 0);
      } else if (data.type === 'PRECACHE_PROGRESS') {
        setProgress({ done: data.done, total: data.total, failed: data.failed });
        if (data.finished) {
          setDownloading(false);
          setStatusMessage(
            data.failed > 0
              ? `Đã tải xong ${data.done - data.failed}/${data.total} trang (${data.failed} trang lỗi mạng).`
              : `Đã tải xong toàn bộ ${data.total} trang để học Offline!`,
          );
          navigator.serviceWorker.ready
            .then((reg) => reg.active?.postMessage({ type: 'GET_CACHE_STATS' }))
            .catch(() => {});
        }
      } else if (data.type === 'CACHE_CLEARED') {
        setCachedLessons(0);
        setCachedTotal(1);
        setStatusMessage('Đã dọn bộ nhớ đệm Offline trên thiết bị.');
      }
    };

    navigator.serviceWorker.addEventListener('message', onMessage);
    return () => {
      navigator.serviceWorker.removeEventListener('message', onMessage);
    };
  }, []);

  const startDownload = async (scope: 'n5' | 'n4' | 'all') => {
    if (downloading || !('serviceWorker' in navigator)) return;
    if (!navigator.onLine) {
      setStatusMessage('Cần kết nối mạng trước khi tải sẵn bài học về máy.');
      return;
    }

    const coreUrls = [
      '/',
      '/?level=n5',
      '/?level=n4',
      '/topics',
      '/topics?level=n4',
      '/visuals',
      '/grammar',
      '/grammar?level=n4',
      '/counters',
      '/flashcards',
      '/flashcards?level=n4',
      '/game',
      '/game?level=n4',
      '/offline',
    ];

    const lessonUrls =
      scope === 'n5'
        ? n5LessonIds.map((id) => `/lessons/${id}`)
        : scope === 'n4'
          ? n4LessonIds.map((id) => `/lessons/${id}`)
          : [
              ...n5LessonIds.map((id) => `/lessons/${id}`),
              ...n4LessonIds.map((id) => `/lessons/${id}`),
              ...topicSlugs.map((slug) => `/topics/${slug}`),
            ];

    const urls = Array.from(new Set([...coreUrls, ...lessonUrls]));

    setDownloading(true);
    setStatusMessage(null);
    setProgress({ done: 0, total: urls.length, failed: 0 });

    const reg = await navigator.serviceWorker.ready;
    reg.active?.postMessage({ type: 'PRECACHE_URLS', urls });
  };

  const clearCache = async () => {
    if (downloading || !('serviceWorker' in navigator)) return;
    const reg = await navigator.serviceWorker.ready;
    reg.active?.postMessage({ type: 'CLEAR_OFFLINE_CACHE' });
  };

  if (!swReady) return null;

  const pct = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <HardDrive className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-stone-900">
              Học Ngoại tuyến (Offline PWA)
            </h2>
            <p className="mt-0.5 text-xs text-stone-600 sm:text-sm">
              Tải sẵn bài học, Ngữ pháp, Số đếm &amp; Flashcard vào máy để học không cần mạng. Kết
              quả ôn tập sẽ tự lưu vào máy và đồng bộ MongoDB khi có mạng trở lại.
            </p>
            {cachedTotal > 1 && (
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Đang lưu sẵn {cachedLessons} bài học ({cachedTotal} trang) trên thiết bị này
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={downloading}
            onClick={() => startDownload('n5')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-100 disabled:opacity-60"
          >
            <CloudDownload className="h-3.5 w-3.5 text-rose-600" />
            Tải sẵn N5 ({n5LessonIds.length} bài)
          </button>
          <button
            type="button"
            disabled={downloading}
            onClick={() => startDownload('n4')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-100 disabled:opacity-60"
          >
            <CloudDownload className="h-3.5 w-3.5 text-rose-600" />
            Tải sẵn N4 ({n4LessonIds.length} bài)
          </button>
          <button
            type="button"
            disabled={downloading}
            onClick={() => startDownload('all')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-stone-800 disabled:opacity-60"
          >
            {downloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CloudDownload className="h-3.5 w-3.5" />
            )}
            Tải tất cả N5 + N4
          </button>
          {cachedTotal > 1 && !downloading && (
            <button
              type="button"
              onClick={clearCache}
              title="Xóa bộ nhớ đệm Offline"
              className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-xs font-medium text-stone-500 hover:bg-rose-50 hover:text-rose-700"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {downloading && (
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
            <span>
              Đang tải dữ liệu học về máy: {progress.done} / {progress.total} trang
            </span>
            <span>{pct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      {statusMessage && !downloading && (
        <p className="mt-3 rounded-xl bg-stone-50 px-3.5 py-2 text-xs font-medium text-stone-700">
          {statusMessage}
        </p>
      )}
    </section>
  );
}
