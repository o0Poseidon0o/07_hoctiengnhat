'use client';

import { scheduleCardReview, type ReviewRating, type StoredCardState } from './srs';

export interface CachedProgressStats {
  xp: number;
  streak: number;
  bestStreak: number;
  weakVocabIds: string[];
  completedSentenceIds: string[];
}

export interface CachedProgressSnapshot {
  flashcards: Record<string, StoredCardState>;
  stats: CachedProgressStats;
  updatedAt?: string;
}

export type OfflineAction =
  | {
      id?: number;
      type: 'flashcard-review';
      payload: { vocabId: string; rating: ReviewRating };
      createdAt: string;
    }
  | {
      id?: number;
      type: 'game-attempt';
      payload: { challengeId: string; correct: boolean; usedHint: boolean };
      createdAt: string;
    };

const DB_NAME = 'nihongo-studio-offline';
const DB_VERSION = 1;
const STORE_QUEUE = 'queue';
const STORE_KV = 'kv';
const PROGRESS_KEY = 'progress';

export const OFFLINE_QUEUE_EVENT = 'nihongo:offline-queue-changed';

const XP_BY_RATING: Record<ReviewRating, number> = {
  again: 2,
  hard: 6,
  good: 10,
  easy: 12,
};

function openDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_QUEUE)) {
          db.createObjectStore(STORE_QUEUE, { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains(STORE_KV)) {
          db.createObjectStore(STORE_KV, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function notifyQueueChanged(syncedCount = 0) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OFFLINE_QUEUE_EVENT, { detail: { syncedCount } }));
}

export async function loadCachedProgress(): Promise<CachedProgressSnapshot | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_KV, 'readonly');
      const req = tx.objectStore(STORE_KV).get(PROGRESS_KEY);
      req.onsuccess = () => resolve(req.result?.value ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveCachedProgress(snapshot: CachedProgressSnapshot): Promise<void> {
  const db = await openDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_KV, 'readwrite');
      tx.objectStore(STORE_KV).put({
        key: PROGRESS_KEY,
        value: { ...snapshot, updatedAt: new Date().toISOString() },
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function fetchProgressWithOfflineFallback(): Promise<CachedProgressSnapshot | null> {
  try {
    const res = await fetch('/api/progress');
    if (res.ok) {
      const data = (await res.json()) as CachedProgressSnapshot;
      if (data && typeof data === 'object' && data.stats) {
        await saveCachedProgress(data);
        return data;
      }
    }
  } catch {
    // offline -> fall back to IndexedDB
  }
  return loadCachedProgress();
}

export async function enqueueOfflineAction(action: Omit<OfflineAction, 'id'>): Promise<void> {
  const db = await openDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_QUEUE, 'readwrite');
      tx.objectStore(STORE_QUEUE).add(action);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
  notifyQueueChanged(0);
}

export async function getPendingQueueCount(): Promise<number> {
  const db = await openDb();
  if (!db) return 0;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_QUEUE, 'readonly');
      const req = tx.objectStore(STORE_QUEUE).count();
      req.onsuccess = () => resolve(req.result ?? 0);
      req.onerror = () => resolve(0);
    } catch {
      resolve(0);
    }
  });
}

async function readAllQueueItems(): Promise<OfflineAction[]> {
  const db = await openDb();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_QUEUE, 'readonly');
      const req = tx.objectStore(STORE_QUEUE).getAll();
      req.onsuccess = () => resolve((req.result as OfflineAction[]) ?? []);
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

async function deleteQueueItem(id: number): Promise<void> {
  const db = await openDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_QUEUE, 'readwrite');
      tx.objectStore(STORE_QUEUE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

let flushingPromise: Promise<{ synced: number; remaining: number }> | null = null;

/** Replay queued offline actions in FIFO order to MongoDB Atlas via API routes. */
export async function flushOfflineQueue(): Promise<{ synced: number; remaining: number }> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    const remaining = await getPendingQueueCount();
    return { synced: 0, remaining };
  }
  if (flushingPromise) return flushingPromise;

  flushingPromise = (async () => {
    const items = await readAllQueueItems();
    let synced = 0;

    for (const item of items) {
      if (item.id === undefined) continue;
      const endpoint =
        item.type === 'flashcard-review' ? '/api/flashcards/review' : '/api/game/attempt';
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.payload),
        });
        if (res.ok || (res.status >= 400 && res.status < 500)) {
          await deleteQueueItem(item.id);
          if (res.ok) synced++;
        } else {
          // 5xx server error: stop and retry later
          break;
        }
      } catch {
        // Still offline: stop and preserve order
        break;
      }
    }

    const remaining = await getPendingQueueCount();
    if (synced > 0) {
      // Refresh local progress snapshot after syncing
      await fetchProgressWithOfflineFallback();
      notifyQueueChanged(synced);
    }
    return { synced, remaining };
  })();

  try {
    return await flushingPromise;
  } finally {
    flushingPromise = null;
  }
}

export async function submitFlashcardReview(
  vocabId: string,
  rating: ReviewRating,
  currentCard?: StoredCardState | null,
): Promise<{ card: StoredCardState; xpGain: number; queuedOffline: boolean }> {
  if (typeof navigator === 'undefined' || navigator.onLine) {
    try {
      const res = await fetch('/api/flashcards/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vocabId, rating }),
      });
      if (res.ok) {
        const data = (await res.json()) as { card: StoredCardState; xpGain: number };
        const cached = await loadCachedProgress();
        if (cached) {
          const weak =
            rating === 'again'
              ? cached.stats.weakVocabIds.includes(vocabId)
                ? cached.stats.weakVocabIds
                : [...cached.stats.weakVocabIds, vocabId]
              : cached.stats.weakVocabIds.filter((id) => id !== vocabId);
          await saveCachedProgress({
            flashcards: { ...cached.flashcards, [vocabId]: data.card },
            stats: {
              ...cached.stats,
              xp: cached.stats.xp + (data.xpGain ?? 0),
              weakVocabIds: weak,
            },
          });
        }
        return { card: data.card, xpGain: data.xpGain ?? 0, queuedOffline: false };
      }
    } catch {
      // Network error -> fall through to offline queue
    }
  }

  const nextCard = scheduleCardReview(vocabId, rating, currentCard);
  const xpGain = XP_BY_RATING[rating];
  await enqueueOfflineAction({
    type: 'flashcard-review',
    payload: { vocabId, rating },
    createdAt: new Date().toISOString(),
  });

  const cached = (await loadCachedProgress()) ?? {
    flashcards: {},
    stats: { xp: 0, streak: 0, bestStreak: 0, weakVocabIds: [], completedSentenceIds: [] },
  };
  const weak =
    rating === 'again'
      ? cached.stats.weakVocabIds.includes(vocabId)
        ? cached.stats.weakVocabIds
        : [...cached.stats.weakVocabIds, vocabId]
      : cached.stats.weakVocabIds.filter((id) => id !== vocabId);

  await saveCachedProgress({
    flashcards: { ...cached.flashcards, [vocabId]: nextCard },
    stats: {
      ...cached.stats,
      xp: cached.stats.xp + xpGain,
      weakVocabIds: weak,
    },
  });

  return { card: nextCard, xpGain, queuedOffline: true };
}

export async function submitGameAttempt(
  challengeId: string,
  correct: boolean,
  usedHint: boolean,
  currentStats: { xp: number; streak: number; completedSentenceIds: string[] },
): Promise<{
  stats: { xp: number; streak: number; completedSentenceIds: string[] };
  queuedOffline: boolean;
}> {
  if (typeof navigator === 'undefined' || navigator.onLine) {
    try {
      const res = await fetch('/api/game/attempt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challengeId, correct, usedHint }),
      });
      if (res.ok) {
        const data = (await res.json()) as { stats: CachedProgressStats };
        const cached = await loadCachedProgress();
        if (cached) {
          await saveCachedProgress({ ...cached, stats: data.stats });
        }
        return { stats: data.stats, queuedOffline: false };
      }
    } catch {
      // Offline -> fall through to queue
    }
  }

  const xpGain = correct ? (usedHint ? 8 : 15) : 0;
  const nextStreak = correct ? currentStats.streak + 1 : 0;
  const nextCompleted =
    correct && !currentStats.completedSentenceIds.includes(challengeId)
      ? [...currentStats.completedSentenceIds, challengeId]
      : currentStats.completedSentenceIds;

  const nextStats = {
    xp: currentStats.xp + xpGain,
    streak: nextStreak,
    completedSentenceIds: nextCompleted,
  };

  await enqueueOfflineAction({
    type: 'game-attempt',
    payload: { challengeId, correct, usedHint },
    createdAt: new Date().toISOString(),
  });

  const cached = (await loadCachedProgress()) ?? {
    flashcards: {},
    stats: { xp: 0, streak: 0, bestStreak: 0, weakVocabIds: [], completedSentenceIds: [] },
  };
  await saveCachedProgress({
    ...cached,
    stats: {
      ...cached.stats,
      xp: nextStats.xp,
      streak: nextStats.streak,
      bestStreak: Math.max(cached.stats.bestStreak, nextStats.streak),
      completedSentenceIds: nextStats.completedSentenceIds,
    },
  });

  return { stats: nextStats, queuedOffline: true };
}
