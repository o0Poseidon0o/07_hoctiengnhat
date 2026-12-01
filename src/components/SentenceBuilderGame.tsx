'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flame,
  HelpCircle,
  Keyboard,
  LayoutGrid,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { SentenceChallenge } from '@/data/types';
import {
  fetchProgressWithOfflineFallback,
  submitGameAttempt,
} from '@/lib/offline-sync';
import { segmentJapaneseFurigana } from '@/lib/ruby';
import { RubyText } from './RubyText';
import { SpeakButton, speakJapanese } from './SpeakButton';

interface Tile {
  uid: string;
  text: string;
}

type InputMode = 'tiles' | 'type';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

/** Normalize Japanese text for fair comparison (ignore spaces and punctuation). */
function normalizeJa(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[\s　。、.,?!？！「」『』（）()・\-ー~～]/g, '')
    .trim();
}

/** Build full Hiragana reading of a Japanese sentence via our N5+N4 dictionary. */
function toHiraganaReading(text: string): string {
  const segments = segmentJapaneseFurigana(text);
  return segments.map((seg) => seg[1] ?? seg[0]).join('');
}

export function SentenceBuilderGame({
  challenges,
  title = 'Trò chơi ghép câu',
  initialLessonId = 'ALL',
}: {
  challenges: SentenceChallenge[];
  title?: string;
  initialLessonId?: string;
}) {
  const availableLessons = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of challenges) {
      counts.set(c.lessonId, (counts.get(c.lessonId) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([id, count]) => ({ id, count }));
  }, [challenges]);

  const resolvedInitial = useMemo(() => {
    if (initialLessonId === 'ALL') return 'ALL';
    const upper = initialLessonId.toUpperCase();
    return availableLessons.some((l) => l.id === upper) ? upper : 'ALL';
  }, [initialLessonId, availableLessons]);

  const [lessonFilter, setLessonFilter] = useState<string>(resolvedInitial);
  const [inputMode, setInputMode] = useState<InputMode>('tiles');
  const [showFurigana, setShowFurigana] = useState(true);
  const [idx, setIdx] = useState(0);

  // Tile mode state
  const [pool, setPool] = useState<Tile[]>([]);
  const [selected, setSelected] = useState<Tile[]>([]);

  // Typing mode state
  const [typedText, setTypedText] = useState('');
  const [showWordBankInTypeMode, setShowWordBankInTypeMode] = useState(true);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [revealedAnswer, setRevealedAnswer] = useState(false);

  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  // Reset filter when level/challenges list changes
  useEffect(() => {
    setLessonFilter(resolvedInitial);
    setIdx(0);
  }, [resolvedInitial, challenges]);

  useEffect(() => {
    fetchProgressWithOfflineFallback()
      .then((data) => {
        if (!data?.stats) return;
        setXp(data.stats.xp ?? 0);
        setStreak(data.stats.streak ?? 0);
        setCompletedIds(data.stats.completedSentenceIds ?? []);
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(
    () =>
      lessonFilter === 'ALL'
        ? challenges
        : challenges.filter((c) => c.lessonId === lessonFilter),
    [challenges, lessonFilter],
  );

  const safeIdx = filtered.length > 0 ? Math.min(idx, filtered.length - 1) : 0;
  const current = filtered[safeIdx] ?? null;

  const completedInSet = useMemo(() => {
    const idSet = new Set(challenges.map((c) => c.id));
    return completedIds.filter((id) => idSet.has(id)).length;
  }, [challenges, completedIds]);

  useEffect(() => {
    if (!current) return;
    const raw: Tile[] = [...current.answer, ...current.distractors].map((text, i) => ({
      uid: `${current.id}-${i}-${text}`,
      text,
    }));
    setPool(shuffle(raw));
    setSelected([]);
    setTypedText('');
    setStatus('idle');
    setShowHint(false);
    setRevealedAnswer(false);
  }, [current]);

  useEffect(() => {
    if (inputMode === 'type' && status !== 'correct') {
      inputRef.current?.focus();
    }
  }, [inputMode, current, status]);

  if (!current) {
    return (
      <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-600">
        Chưa có bài tập ghép câu cho mục này.
      </div>
    );
  }

  const targetSentence = current.answer.join('');
  const targetReading = toHiraganaReading(targetSentence);

  const pickTile = (tile: Tile) => {
    if (status === 'correct') return;
    setStatus('idle');
    setPool((p) => p.filter((t) => t.uid !== tile.uid));
    setSelected((s) => [...s, tile]);
  };

  const removeTile = (tile: Tile) => {
    if (status === 'correct') return;
    setStatus('idle');
    setSelected((s) => s.filter((t) => t.uid !== tile.uid));
    setPool((p) => [...p, tile]);
  };

  const appendTypedToken = (text: string) => {
    if (status === 'correct') return;
    setStatus('idle');
    setTypedText((prev) => `${prev}${text}`);
    inputRef.current?.focus();
  };

  const resetBoard = () => {
    setPool((p) => shuffle([...p, ...selected]));
    setSelected([]);
    setTypedText('');
    setStatus('idle');
    setRevealedAnswer(false);
    if (inputMode === 'type') inputRef.current?.focus();
  };

  const canCheck =
    inputMode === 'tiles' ? selected.length > 0 : typedText.trim().length > 0;

  const checkAnswer = async () => {
    if (!canCheck || status === 'correct') return;

    const rawUser = inputMode === 'tiles' ? selected.map((t) => t.text).join('') : typedText;
    const normUser = normalizeJa(rawUser);
    const normTarget = normalizeJa(targetSentence);
    const normTargetKana = normalizeJa(targetReading);
    const normUserKana = normalizeJa(toHiraganaReading(rawUser));

    const isCorrect =
      normUser === normTarget ||
      normUser === normTargetKana ||
      (normUserKana.length > 0 && normUserKana === normTargetKana);

    setStatus(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      speakJapanese(targetSentence);
    }

    try {
      const result = await submitGameAttempt(current.id, isCorrect, showHint || revealedAnswer, {
        xp,
        streak,
        completedSentenceIds: completedIds,
      });
      setXp(result.stats.xp);
      setStreak(result.stats.streak);
      setCompletedIds(result.stats.completedSentenceIds ?? []);
    } catch {
      // keep playing locally if offline
    }
  };

  const prevChallenge = () => {
    setIdx((i) => (i - 1 + filtered.length) % filtered.length);
  };

  const nextChallenge = () => {
    setIdx((i) => (i + 1) % filtered.length);
  };

  const isSolvedBefore = completedIds.includes(current.id);

  return (
    <div className="space-y-4">
      {/* Header stats & Lesson Selector */}
      <div className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-bold text-stone-900">{title}</div>
            <div className="text-xs text-stone-500">
              Câu {safeIdx + 1} / {filtered.length} ·{' '}
              <Link
                href={`/lessons/${current.lessonId}`}
                className="font-semibold text-[#c83e2b] hover:underline"
              >
                Bài {current.lessonId}
              </Link>
              {isSolvedBefore ? ' · Đã hoàn thành' : ''}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {availableLessons.length > 1 && (
              <select
                value={lessonFilter}
                onChange={(e) => {
                  setLessonFilter(e.target.value);
                  setIdx(0);
                }}
                aria-label="Chọn bài học để ghép câu"
                className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-800 outline-none focus:border-rose-400"
              >
                <option value="ALL">Tất cả ({challenges.length} câu)</option>
                {availableLessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    Bài {l.id} ({l.count} câu)
                  </option>
                ))}
              </select>
            )}
            <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
              <Sparkles className="h-3.5 w-3.5" />
              {xp} XP
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-800">
              <Flame className="h-3.5 w-3.5" />
              Combo {streak}
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
              <Trophy className="h-3.5 w-3.5" />
              {completedInSet}/{challenges.length}
            </span>
          </div>
        </div>

        {/* Quick Lesson Pill Bar when multiple lessons are available */}
        {availableLessons.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto border-t border-stone-100 pt-3 pb-0.5">
            <button
              type="button"
              onClick={() => {
                setLessonFilter('ALL');
                setIdx(0);
              }}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                lessonFilter === 'ALL'
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              Tất cả
            </button>
            {availableLessons.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setLessonFilter(l.id);
                  setIdx(0);
                }}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  lessonFilter === l.id
                    ? 'bg-[#c83e2b] text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-rose-50 hover:text-[#c83e2b]'
                }`}
              >
                {l.id}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Prompt & Assembly / Typing Board */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        {/* Top bar: Mode toggle + Furigana toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-stone-200 bg-stone-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setInputMode('tiles');
                setStatus('idle');
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                inputMode === 'tiles'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Chọn thẻ từ
            </button>
            <button
              type="button"
              onClick={() => {
                setInputMode('type');
                setStatus('idle');
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                inputMode === 'type'
                  ? 'bg-[#c83e2b] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Keyboard className="h-3.5 w-3.5" />
              Tự gõ câu
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFurigana((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              {showFurigana ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showFurigana ? 'Ẩn Hiragana' : 'Hiện Hiragana'}
            </button>
            <Link
              href={`/lessons/${current.lessonId}`}
              className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#c83e2b]" />
              Bài {current.lessonId}
            </Link>
          </div>
        </div>

        <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-400">
          {inputMode === 'tiles'
            ? 'Ghép câu tiếng Nhật tương ứng'
            : 'Gõ câu tiếng Nhật tương ứng (Kanji hoặc Hiragana đều được)'}
        </div>
        <div className="mt-1.5 text-xl font-bold text-stone-900 sm:text-2xl">{current.vi}</div>

        {/* Mode 1: Tile Selection */}
        {inputMode === 'tiles' ? (
          <>
            <div
              className={`mt-5 flex min-h-[80px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3.5 transition ${
                status === 'correct'
                  ? 'border-emerald-400 bg-emerald-50/60'
                  : status === 'wrong'
                    ? 'border-rose-300 bg-rose-50/50'
                    : 'border-stone-200 bg-stone-50/60'
              }`}
            >
              {selected.length === 0 ? (
                <span className="text-sm text-stone-400">
                  Bấm vào các thẻ từ bên dưới theo đúng thứ tự câu (hoặc chuyển sang &ldquo;Tự gõ câu&rdquo; để gõ phím)...
                </span>
              ) : (
                selected.map((tile) => (
                  <button
                    key={tile.uid}
                    type="button"
                    onClick={() => removeTile(tile)}
                    className="font-jp rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-base font-semibold leading-loose text-stone-900 shadow-xs transition hover:border-rose-300 hover:bg-rose-50"
                  >
                    <RubyText
                      segments={segmentJapaneseFurigana(tile.text)}
                      showFurigana={showFurigana}
                    />
                  </button>
                ))
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {pool.map((tile) => (
                <button
                  key={tile.uid}
                  type="button"
                  onClick={() => pickTile(tile)}
                  className="font-jp rounded-xl border border-stone-200 bg-stone-100/80 px-3.5 py-2 text-base font-medium leading-loose text-stone-800 transition hover:-translate-y-0.5 hover:border-stone-400 hover:bg-white"
                >
                  <RubyText
                    segments={segmentJapaneseFurigana(tile.text)}
                    showFurigana={showFurigana}
                  />
                </button>
              ))}
            </div>
          </>
        ) : (
          /* Mode 2: Free Typing */
          <div className="mt-5 space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (status === 'correct') nextChallenge();
                else checkAnswer();
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={typedText}
                onChange={(e) => {
                  setTypedText(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                disabled={status === 'correct'}
                placeholder="Gõ tiếng Nhật tại đây (VD: わたしはがくせいです hoặc 私は学生です)..."
                className={`font-jp w-full rounded-2xl border-2 px-4 py-3.5 text-lg font-semibold text-stone-900 outline-none transition placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:text-stone-400 ${
                  status === 'correct'
                    ? 'border-emerald-400 bg-emerald-50/60'
                    : status === 'wrong'
                      ? 'border-rose-400 bg-rose-50/40'
                      : 'border-stone-300 bg-stone-50/50 focus:border-[#c83e2b] focus:bg-white'
                }`}
              />
            </form>

            <div className="flex items-center justify-between text-xs text-stone-500">
              <span>Nhấn Enter để kiểm tra nhanh · Không phân biệt dấu chấm/khoảng trắng.</span>
              <button
                type="button"
                onClick={() => setShowWordBankInTypeMode((v) => !v)}
                className="font-semibold text-stone-600 hover:text-stone-900"
              >
                {showWordBankInTypeMode ? 'Ẩn thẻ gợi ý' : 'Hiện thẻ gợi ý'}
              </button>
            </div>

            {showWordBankInTypeMode && (
              <div className="flex flex-wrap gap-1.5 rounded-xl bg-stone-50 p-3">
                <span className="w-full text-[11px] font-semibold uppercase tracking-wide text-stone-400">
                  Bấm để chèn nhanh từ vào ô gõ:
                </span>
                {pool.map((tile) => (
                  <button
                    key={tile.uid}
                    type="button"
                    disabled={status === 'correct'}
                    onClick={() => appendTypedToken(tile.text)}
                    className="font-jp rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-sm font-medium leading-loose text-stone-800 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-40"
                  >
                    <RubyText
                      segments={segmentJapaneseFurigana(tile.text)}
                      showFurigana={showFurigana}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Hint */}
        {showHint && current.hint && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-950">
            <strong>Gợi ý:</strong> {current.hint}
          </div>
        )}

        {/* Revealed answer when learner is stuck */}
        {revealedAnswer && status !== 'correct' && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sky-950">
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-sky-700">Đáp án mẫu</div>
              <div className="font-jp mt-0.5 text-base font-bold leading-loose">
                <RubyText
                  segments={segmentJapaneseFurigana(targetSentence)}
                  showFurigana={true}
                />
                。
              </div>
              <div className="font-jp text-xs text-sky-800">({targetReading})</div>
            </div>
            <SpeakButton text={targetSentence} label="Nghe câu" size="sm" />
          </div>
        )}

        {/* Feedback */}
        {status === 'correct' && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-900">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              <div className="text-sm font-semibold">
                Chính xác!{' '}
                <span className="font-jp ml-1 text-base leading-loose">
                  <RubyText
                    segments={segmentJapaneseFurigana(targetSentence)}
                    showFurigana={showFurigana}
                  />
                  。
                </span>
              </div>
            </div>
            <SpeakButton text={targetSentence} label="Nghe lại câu" size="md" />
          </div>
        )}

        {status === 'wrong' && (
          <div className="mt-4 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <div className="font-semibold">
                Chưa đúng thứ tự hoặc trợ từ. Bạn thử lại hoặc bấm &ldquo;Xem đáp án&rdquo; nhé!
              </div>
              {current.hint && <div className="mt-0.5 text-rose-800">{current.hint}</div>}
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={resetBoard}
              disabled={!canCheck || status === 'correct'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
            {current.hint && (
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                Gợi ý
              </button>
            )}
            {status !== 'correct' && (
              <button
                type="button"
                onClick={() => setRevealedAnswer((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800 hover:bg-sky-100"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {revealedAnswer ? 'Ẩn đáp án' : 'Xem đáp án'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevChallenge}
                  aria-label="Câu trước"
                  className="inline-flex items-center justify-center rounded-xl border border-stone-200 p-2 text-stone-600 hover:bg-stone-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextChallenge}
                  aria-label="Bỏ qua sang câu tiếp"
                  title="Câu tiếp theo"
                  className="inline-flex items-center justify-center rounded-xl border border-stone-200 p-2 text-stone-600 hover:bg-stone-50"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            {status === 'correct' ? (
              <button
                type="button"
                onClick={nextChallenge}
                className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Câu tiếp theo →
              </button>
            ) : (
              <button
                type="button"
                disabled={!canCheck}
                onClick={checkAnswer}
                className="rounded-xl bg-[#c83e2b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b03524] disabled:opacity-40"
              >
                Kiểm tra
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
