'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Gamepad2,
  Image as ImageIcon,
  Tag,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { SceneHotspot, TopicScene } from '@/data/topic-scenes';
import { buildWordRuby, segmentJapaneseFurigana } from '@/lib/ruby';
import { RubyText } from './RubyText';
import { SpeakButton, speakJapanese } from './SpeakButton';

export function TopicSceneDictionary({ scene }: { scene: TopicScene }) {
  const [activeId, setActiveId] = useState<string>(scene.hotspots[0]?.id ?? '1');
  const [showLabelsOnImage, setShowLabelsOnImage] = useState(true);
  const [showFurigana, setShowFurigana] = useState(true);

  // Quick interactive quiz mode on the picture
  const [quizMode, setQuizMode] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [quizScore, setQuizScore] = useState(0);

  const activeSpot: SceneHotspot | undefined =
    scene.hotspots.find((h) => h.id === activeId) ?? scene.hotspots[0];

  const quizTarget = scene.hotspots[quizIdx] ?? scene.hotspots[0];

  const handleSelectSpot = (spot: SceneHotspot) => {
    if (quizMode && quizTarget) {
      if (spot.id === quizTarget.id) {
        setQuizFeedback('correct');
        setQuizScore((s) => s + 1);
        setActiveId(spot.id);
        speakJapanese(spot.word.replace(/（[^）]*）/g, ''));
      } else {
        setQuizFeedback('wrong');
      }
      return;
    }

    setActiveId(spot.id);
    speakJapanese(spot.word.replace(/（[^）]*）/g, ''));
  };

  const toggleQuizMode = () => {
    setQuizMode((v) => !v);
    setQuizIdx(0);
    setQuizScore(0);
    setQuizFeedback('idle');
  };

  const nextQuiz = () => {
    setQuizFeedback('idle');
    setQuizIdx((i) => (i + 1) % scene.hotspots.length);
  };

  return (
    <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-6">
        <div className="flex items-start gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-[#c83e2b]">
            <ImageIcon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-stone-900 sm:text-lg">{scene.sceneTitle}</h2>
            <p className="text-xs text-stone-600 sm:text-sm">{scene.sceneSubtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!quizMode && (
            <button
              type="button"
              onClick={() => setShowLabelsOnImage((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              <Tag className="h-3.5 w-3.5" />
              {showLabelsOnImage ? 'Ẩn chữ trên tranh' : 'Hiện chữ trên tranh'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowFurigana((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
          >
            {showFurigana ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showFurigana ? 'Ẩn Hiragana' : 'Hiện Hiragana'}
          </button>
          <button
            type="button"
            onClick={toggleQuizMode}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              quizMode
                ? 'bg-amber-600 text-white hover:bg-amber-700'
                : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            {quizMode ? 'Thoát tìm tranh' : 'Tìm từ trên tranh'}
          </button>
        </div>
      </div>

      {/* Quiz Banner when active */}
      {quizMode && quizTarget && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200 bg-amber-50 px-5 py-3 text-sm sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 text-xs font-bold text-amber-950">
              Câu {quizIdx + 1}/{scene.hotspots.length} · Điểm: {quizScore}
            </span>
            <span className="font-semibold text-stone-900">
              Bấm vào đúng vị trí của:
            </span>
            <span className="font-jp rounded-lg bg-white px-2.5 py-1 text-base font-extrabold text-[#c83e2b] ring-1 ring-rose-200">
              <RubyText
                segments={buildWordRuby(quizTarget.word, quizTarget.reading)}
                showFurigana={showFurigana}
              />
            </span>
            {quizTarget.hanViet !== '—' && (
              <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-900">
                {quizTarget.hanViet}
              </span>
            )}
            <span className="font-bold text-stone-700">({quizTarget.meaning})</span>
          </div>

          <div className="flex items-center gap-2">
            {quizFeedback === 'correct' && (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Chính xác!
              </span>
            )}
            {quizFeedback === 'wrong' && (
              <span className="inline-flex items-center gap-1 font-bold text-rose-700">
                <XCircle className="h-4 w-4" />
                Chưa đúng, thử chạm chỗ khác nhé!
              </span>
            )}
            {quizFeedback === 'correct' && (
              <button
                type="button"
                onClick={nextQuiz}
                className="rounded-lg bg-emerald-700 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-800"
              >
                Từ tiếp theo →
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Content: Interactive Picture + Focused Detail Card */}
      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Picture Canvas with Hotspots */}
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#fdf6ec] shadow-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={scene.image}
            alt={scene.sceneTitle}
            className="h-full w-full object-cover select-none"
          />

          {scene.hotspots.map((spot) => {
            const isSelected = !quizMode && spot.id === activeSpot?.id;
            const isSolvedTarget = quizMode && quizFeedback === 'correct' && spot.id === quizTarget?.id;

            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleSelectSpot(spot)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                aria-label={`${spot.word} — ${spot.meaning}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              >
                <span
                  className={`flex items-center gap-1 rounded-full border-2 px-2 py-0.5 shadow-md transition-transform ${
                    isSelected || isSolvedTarget
                      ? 'scale-110 border-white bg-[#c83e2b] text-white ring-4 ring-rose-500/30'
                      : 'border-white bg-stone-900/85 text-white hover:scale-110 hover:bg-[#c83e2b]'
                  }`}
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/25 text-[10px] font-extrabold">
                    {spot.id}
                  </span>
                  {!quizMode && showLabelsOnImage && (
                    <span className="font-jp text-[11px] font-bold leading-snug whitespace-nowrap sm:text-xs">
                      <RubyText
                        segments={buildWordRuby(spot.word, spot.reading)}
                        showFurigana={showFurigana}
                        rtClassName="text-amber-200 font-bold"
                      />
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Focused Vocabulary + Kanji Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#faf8f5] p-5">
          {activeSpot ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c83e2b] text-xs font-extrabold text-white">
                      {activeSpot.id}
                    </span>
                    {activeSpot.hanViet !== '—' && (
                      <span className="rounded-md bg-rose-100 px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-[#c83e2b]">
                        Hán-Việt: {activeSpot.hanViet}
                      </span>
                    )}
                    <Link
                      href={`/lessons/${activeSpot.lessonId}`}
                      className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-stone-600 ring-1 ring-stone-200 hover:text-rose-700"
                    >
                      Bài {activeSpot.lessonId}
                    </Link>
                  </div>

                  <div className="font-jp mt-3 text-3xl font-extrabold leading-loose text-stone-900">
                    <RubyText
                      segments={buildWordRuby(activeSpot.word, activeSpot.reading)}
                      showFurigana={showFurigana}
                    />
                  </div>
                  <div className="font-jp text-sm font-medium text-stone-500">
                    {activeSpot.reading}
                  </div>
                  <div className="mt-1.5 text-lg font-bold text-[#2d6a4f]">
                    {activeSpot.meaning}
                  </div>
                </div>

                <SpeakButton
                  text={activeSpot.word.replace(/（[^）]*）/g, '')}
                  size="md"
                  label="Nghe từ"
                />
              </div>

              {/* Contextual Example */}
              <div className="rounded-xl border border-stone-200 bg-white p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                    Câu tình huống thực tế
                  </span>
                  <SpeakButton text={activeSpot.exampleJa} size="sm" />
                </div>
                <div className="font-jp mt-1.5 text-base font-bold leading-loose text-stone-900">
                  <RubyText
                    segments={segmentJapaneseFurigana(activeSpot.exampleJa)}
                    showFurigana={showFurigana}
                  />
                </div>
                <div className="mt-0.5 text-sm text-stone-600">{activeSpot.exampleVi}</div>
              </div>
            </div>
          ) : null}

          {/* Quick clickable word chips for all hotspots in this picture */}
          <div className="mt-4 border-t border-stone-200/80 pt-3">
            <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-500">
              <span>Từ vựng &amp; Hán tự trong tranh ({scene.hotspots.length})</span>
              <span className="inline-flex items-center gap-1 text-[#c83e2b]">
                <Volume2 className="h-3 w-3" /> Bấm để nghe
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {scene.hotspots.map((spot) => {
                const selected = spot.id === activeSpot?.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelectSpot(spot)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? 'border-[#c83e2b] bg-[#c83e2b] text-white shadow-xs'
                        : 'border-stone-200 bg-white text-stone-800 hover:border-rose-300 hover:bg-rose-50'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                        selected ? 'bg-white/25 text-white' : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      {spot.id}
                    </span>
                    <span className="font-jp font-bold leading-loose">
                      <RubyText
                        segments={buildWordRuby(spot.word, spot.reading)}
                        showFurigana={showFurigana}
                        rtClassName={selected ? 'text-rose-100' : 'text-stone-500'}
                      />
                    </span>
                    {!quizMode && (
                      <span className={selected ? 'text-rose-100' : 'text-stone-500'}>
                        · {spot.meaning}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {activeSpot && (
              <Link
                href={`/lessons/${activeSpot.lessonId}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#c83e2b] hover:underline"
              >
                Học đầy đủ ngữ pháp &amp; chữ Hán trong Bài {activeSpot.lessonId}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
