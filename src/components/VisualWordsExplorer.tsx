'use client';

import { useState } from 'react';
import {
  ArrowLeftRight,
  Award,
  CalendarClock,
  CheckCircle2,
  Eye,
  EyeOff,
  Gauge,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  ADJECTIVE_PAIRS,
  DEGREE_SCALE,
  EXTRA_TIME_WORDS,
  FREQUENCY_SCALE,
  MOTION_ADVERBS,
  TIME_AXES,
  VISUAL_QUIZZES,
} from '@/data/visual-words';
import { buildWordRuby, segmentJapaneseFurigana } from '@/lib/ruby';
import { AnimatedMotionClip } from './AnimatedMotionClip';
import { RubyText } from './RubyText';
import { SpeakButton, speakJapanese } from './SpeakButton';

type SectionTab = 'time' | 'adjectives' | 'adverbs' | 'quiz';

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export function VisualWordsExplorer() {
  const [tab, setTab] = useState<SectionTab>('time');
  const [showFurigana, setShowFurigana] = useState(true);
  const [selectedFreqIdx, setSelectedFreqIdx] = useState(0);
  const [selectedDegIdx, setSelectedDegIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeFreq = FREQUENCY_SCALE[selectedFreqIdx] ?? FREQUENCY_SCALE[0]!;
  const activeDeg = DEGREE_SCALE[selectedDegIdx] ?? DEGREE_SCALE[0]!;

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = VISUAL_QUIZZES.filter((q) => quizAnswers[q.id] === q.answerIndex).length;

  const tabs: { key: SectionTab; label: string; icon: typeof CalendarClock }[] = [
    { key: 'time', label: 'Trục Thời gian', icon: CalendarClock },
    { key: 'adjectives', label: 'Cặp Tính từ (Hoạt ảnh)', icon: ArrowLeftRight },
    { key: 'adverbs', label: 'Trạng từ & Thang đo', icon: Gauge },
    { key: 'quiz', label: 'Đoán từ qua hoạt ảnh', icon: HelpCircle },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
              <Sparkles className="h-3.5 w-3.5" />
              Học Trực quan bằng Hoạt ảnh &amp; Trục Thời gian (100% Offline)
            </div>
            <h1 className="mt-2 text-2xl font-bold text-stone-900 sm:text-3xl">
              Tính từ, Trạng từ &amp; Thời gian (JLPT N5 &amp; N4)
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              Ghi nhớ nhanh qua trục thời gian quá khứ – hiện tại – tương lai, clip hoạt ảnh đối lập
              và thang đo tần suất / mức độ trực quan.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFurigana((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
          >
            {showFurigana ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showFurigana ? 'Ẩn Hiragana nhỏ' : 'Hiện Hiragana nhỏ'}
          </button>
        </div>

        {/* Tab Strip */}
        <div className="mt-5 inline-flex flex-wrap gap-1.5 rounded-2xl border border-stone-200 bg-stone-50 p-1.5">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                tab === key
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:bg-white hover:text-stone-900'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ==================== TAB 1: TRỤC THỜI GIAN ==================== */}
      {tab === 'time' && (
        <div className="space-y-6">
          {/* Golden Rule */}
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 sm:p-5">
            <div className="text-base font-extrabold text-[#c83e2b] sm:text-lg">
              ★ Quy tắc vàng Trạng từ Thời gian
            </div>
            <ul className="mt-2 space-y-1.5 text-sm font-bold text-stone-800 sm:text-base">
              <li>
                • Nhớ bộ 3 tiền tố cho Tuần &amp; Tháng:{' '}
                <span className="text-sky-800">先 (せん) = Trước</span> ·{' '}
                <span className="text-emerald-800">今 (こん) = Này</span> ·{' '}
                <span className="text-rose-700">来 (らい) = Sau</span>.
              </li>
              <li>
                • <span className="text-[#c83e2b]">KHÔNG dùng trợ từ「に」</span> sau các từ chỉ
                thời gian tương đối như 今日, 昨日, 明日, 先週, 来年, 毎日!
              </li>
              <li>
                • Các ô <span className="text-[#c83e2b]">viền đỏ đậm</span> là cách đọc ĐẶC BIỆT cần
                thuộc kỹ (đặc biệt là bộ <strong>Ngày</strong> và bộ <strong>Năm</strong>).
              </li>
            </ul>
          </div>

          {TIME_AXES.map((axis) => (
            <section
              key={axis.id}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <h2 className="text-lg font-extrabold text-stone-900 sm:text-xl">{axis.title}</h2>
              <div className="font-jp mt-2 rounded-xl border-2 border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-sm font-extrabold text-stone-900 sm:text-base">
                {axis.formula}
              </div>
              <p className="mt-2 text-sm font-bold text-amber-900">★ {axis.tip}</p>

              {/* 5-step Timeline */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {axis.nodes.map((node, idx) => {
                  const isPresent = node.tense === 'present';
                  const isPast = node.tense === 'past';
                  return (
                    <div
                      key={idx}
                      onClick={() => speakJapanese(node.reading)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          speakJapanese(node.reading);
                        }
                      }}
                      className={`cursor-pointer rounded-2xl border-2 p-3.5 transition hover:shadow-md ${
                        isPresent
                          ? 'border-[#c83e2b] bg-rose-50/70 ring-2 ring-rose-200'
                          : node.special
                            ? 'border-rose-300 bg-rose-50/30'
                            : isPast
                              ? 'border-sky-200 bg-sky-50/40'
                              : 'border-emerald-200 bg-emerald-50/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                            isPresent
                              ? 'bg-[#c83e2b] text-white'
                              : isPast
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {isPresent ? 'Hiện tại' : isPast ? 'Quá khứ (ました)' : 'Tương lai (ます)'}
                        </span>
                        <SpeakButton text={node.reading} size="sm" />
                      </div>

                      <div className="font-jp mt-2 text-2xl font-extrabold leading-loose text-stone-900">
                        <RubyText
                          segments={buildWordRuby(node.word, node.reading)}
                          showFurigana={showFurigana}
                          rtClassName={node.special ? 'text-[#c83e2b] font-bold' : 'text-stone-600'}
                        />
                      </div>
                      <div
                        className={`font-jp text-xs font-bold ${
                          node.special ? 'text-[#c83e2b]' : 'text-stone-500'
                        }`}
                      >
                        {node.reading} {node.special ? '★' : ''}
                      </div>
                      <div className="text-[11px] font-bold text-stone-400">{node.hanViet}</div>
                      <div className="mt-1 text-base font-extrabold text-[#2d6a4f]">
                        {node.meaning}
                      </div>

                      <div className="mt-2 border-t border-stone-200/70 pt-2 text-xs">
                        <div className="font-jp font-semibold leading-loose text-stone-800">
                          <RubyText
                            segments={segmentJapaneseFurigana(node.exampleJa)}
                            showFurigana={showFurigana}
                          />
                        </div>
                        <div className="text-stone-500">{node.exampleVi}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Extra Time Words: Buổi / Mỗi / Mốc */}
          <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-extrabold text-stone-900 sm:text-xl">
              Buổi trong ngày · Chu kỳ 毎 (Mỗi) · Mốc thời gian hay dùng
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {EXTRA_TIME_WORDS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-xl border border-stone-200 bg-stone-50/70 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold uppercase text-stone-500 ring-1 ring-stone-200">
                        {item.group === 'buoi'
                          ? 'Buổi'
                          : item.group === 'moi'
                            ? 'Chu kỳ 毎'
                            : 'Mốc thời gian'}
                      </span>
                      <div className="font-jp mt-1.5 text-xl font-extrabold leading-loose text-stone-900">
                        <RubyText
                          segments={buildWordRuby(item.word, item.reading)}
                          showFurigana={showFurigana}
                        />
                      </div>
                      {item.hanViet !== '—' && (
                        <div className="text-[11px] font-bold text-[#c83e2b]">{item.hanViet}</div>
                      )}
                      <div className="mt-0.5 text-sm font-bold text-[#2d6a4f]">{item.meaning}</div>
                    </div>
                    <SpeakButton text={item.reading} size="sm" />
                  </div>
                  <div className="mt-2 border-t border-stone-200/70 pt-2 text-xs">
                    <div className="font-jp font-semibold leading-loose text-stone-800">
                      <RubyText
                        segments={segmentJapaneseFurigana(item.exampleJa)}
                        showFurigana={showFurigana}
                      />
                    </div>
                    <div className="text-stone-500">{item.exampleVi}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 2: CẶP TÍNH TỪ ĐỐI LẬP CÓ HOẠT ẢNH ==================== */}
      {tab === 'adjectives' && (
        <div className="grid gap-5 lg:grid-cols-2">
          {ADJECTIVE_PAIRS.map((pair) => (
            <div
              key={pair.id}
              className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-stone-100 px-3 py-0.5 text-xs font-bold text-stone-700">
                  {pair.category}
                </span>
                <span className="text-xs font-semibold text-stone-400">Cặp đối lập ↔</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[pair.left, pair.right].map((side, sIdx) => (
                  <div
                    key={sIdx}
                    className={`flex flex-col justify-between rounded-2xl border p-3.5 ${
                      sIdx === 0
                        ? 'border-rose-200/80 bg-rose-50/30'
                        : 'border-sky-200/80 bg-sky-50/30'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <AnimatedMotionClip kind={side.clip} />
                        <div className="flex flex-col items-end gap-1">
                          <SpeakButton text={side.reading} size="sm" />
                          <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-stone-600 ring-1 ring-stone-200">
                            {side.adjType} · {side.level.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      <div className="font-jp mt-2.5 text-2xl font-extrabold leading-loose text-stone-900">
                        <RubyText
                          segments={buildWordRuby(side.word, side.reading)}
                          showFurigana={showFurigana}
                        />
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-[#c83e2b]">{side.hanViet}</span>
                        <span className="text-stone-400">·</span>
                        <span className="font-jp text-stone-500">{side.reading}</span>
                      </div>
                      <div className="mt-0.5 text-base font-extrabold text-[#2d6a4f]">
                        {side.meaning}
                      </div>
                    </div>

                    <div className="mt-2.5 border-t border-stone-200/70 pt-2 text-xs">
                      <div className="font-jp font-semibold leading-loose text-stone-800">
                        <RubyText
                          segments={segmentJapaneseFurigana(side.exampleJa)}
                          showFurigana={showFurigana}
                        />
                      </div>
                      <div className="text-stone-500">{side.exampleVi}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================== TAB 3: TRẠNG TỪ & THANG ĐO ==================== */}
      {tab === 'adverbs' && (
        <div className="space-y-6">
          {/* Interactive Frequency Scale + Degree Scale */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Frequency 7-Day Calendar */}
            <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-extrabold text-stone-900">
                1. Thang đo Tần suất (Lịch 7 ngày trong tuần)
              </h2>
              <p className="mt-0.5 text-xs text-stone-600 sm:text-sm">
                Bấm từng mức để xem số ngày thực hiện trong tuần và nghe phát âm.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {FREQUENCY_SCALE.map((lvl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedFreqIdx(idx);
                      speakJapanese(lvl.word.replace(/～.*$/, ''));
                    }}
                    className={`font-jp rounded-xl border px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      selectedFreqIdx === idx
                        ? 'border-[#c83e2b] bg-[#c83e2b] text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-rose-50'
                    }`}
                  >
                    {lvl.word}
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-stone-200 bg-[#faf8f5] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-jp text-2xl font-extrabold text-stone-900">
                      <RubyText
                        segments={buildWordRuby(activeFreq.word, activeFreq.reading)}
                        showFurigana={showFurigana}
                      />
                    </div>
                    <div className="text-base font-bold text-[#2d6a4f]">{activeFreq.meaning}</div>
                  </div>
                  <SpeakButton text={activeFreq.exampleJa} size="md" />
                </div>

                {/* 7-day animated calendar visual */}
                <div className="mt-4 grid grid-cols-7 gap-1.5">
                  {WEEKDAYS.map((day, dIdx) => {
                    const active = dIdx < activeFreq.daysActive;
                    return (
                      <div
                        key={day}
                        className={`flex flex-col items-center rounded-xl border py-2 text-xs font-extrabold transition-all duration-300 ${
                          active
                            ? 'scale-105 border-emerald-400 bg-emerald-500 text-white shadow-xs'
                            : 'border-stone-200 bg-white text-stone-400'
                        }`}
                      >
                        <span>{day}</span>
                        <span className="mt-1 text-base">{active ? '●' : '○'}</span>
                      </div>
                    );
                  })}
                </div>

                {activeFreq.requiresNegative && (
                  <div className="mt-3 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-[#c83e2b]">
                    ★ Bắt buộc đi với động từ / tính từ PHỦ ĐỊNH (～ません / ～ない)!
                  </div>
                )}

                <div className="mt-3 border-t border-stone-200 pt-2.5 text-sm">
                  <div className="font-jp font-bold leading-loose text-stone-900">
                    <RubyText
                      segments={segmentJapaneseFurigana(activeFreq.exampleJa)}
                      showFurigana={showFurigana}
                    />
                  </div>
                  <div className="text-xs text-stone-600">{activeFreq.exampleVi}</div>
                </div>
              </div>
            </section>

            {/* Degree Water/Energy Meter */}
            <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-extrabold text-stone-900">
                2. Thang đo Mức độ (0% → 100%)
              </h2>
              <p className="mt-0.5 text-xs text-stone-600 sm:text-sm">
                So sánh trực quan mức độ từ “Rất / Cực kỳ” xuống tới “Hoàn toàn không”.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {DEGREE_SCALE.map((lvl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedDegIdx(idx);
                      speakJapanese(lvl.word.split('/')[0]!.replace(/～.*$/, '').trim());
                    }}
                    className={`font-jp rounded-xl border px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      selectedDegIdx === idx
                        ? 'border-[#2d6a4f] bg-[#2d6a4f] text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-emerald-50'
                    }`}
                  >
                    {lvl.word}
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-stone-200 bg-[#faf8f5] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-jp text-2xl font-extrabold text-stone-900">
                      <RubyText
                        segments={buildWordRuby(activeDeg.word, activeDeg.reading)}
                        showFurigana={showFurigana}
                      />
                    </div>
                    <div className="text-base font-bold text-[#2d6a4f]">{activeDeg.meaning}</div>
                  </div>
                  <SpeakButton text={activeDeg.exampleJa} size="md" />
                </div>

                {/* Animated Meter Bar */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-xs font-extrabold text-stone-600">
                    <span>Mức độ</span>
                    <span>{activeDeg.percent}%</span>
                  </div>
                  <div className="h-5 w-full overflow-hidden rounded-full bg-stone-200 p-0.5">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        activeDeg.percent >= 75
                          ? 'bg-[#c83e2b]'
                          : activeDeg.percent >= 40
                            ? 'bg-amber-500'
                            : 'bg-sky-500'
                      }`}
                      style={{ width: `${Math.max(activeDeg.percent, 4)}%` }}
                    />
                  </div>
                </div>

                {activeDeg.requiresNegative && (
                  <div className="mt-3 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-[#c83e2b]">
                    ★ Bắt buộc đi với PHỦ ĐỊNH ở cuối câu!
                  </div>
                )}

                <div className="mt-3 border-t border-stone-200 pt-2.5 text-sm">
                  <div className="font-jp font-bold leading-loose text-stone-900">
                    <RubyText
                      segments={segmentJapaneseFurigana(activeDeg.exampleJa)}
                      showFurigana={showFurigana}
                    />
                  </div>
                  <div className="text-xs text-stone-600">{activeDeg.exampleVi}</div>
                </div>
              </div>
            </section>
          </div>

          {/* Motion Adverbs Grid */}
          <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-extrabold text-stone-900 sm:text-xl">
              3. Clip hoạt ảnh Trạng từ Động thái &amp; Biến đổi (N5 &amp; N4)
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MOTION_ADVERBS.map((adv) => (
                <div
                  key={adv.id}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50/60 p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <AnimatedMotionClip kind={adv.clip} size="sm" />
                      <div className="flex flex-col items-end gap-1">
                        <SpeakButton text={adv.reading} size="sm" />
                        <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase text-stone-600 ring-1 ring-stone-200">
                          {adv.level}
                        </span>
                      </div>
                    </div>

                    <div className="font-jp mt-2.5 text-2xl font-extrabold leading-loose text-stone-900">
                      <RubyText
                        segments={buildWordRuby(adv.word, adv.reading)}
                        showFurigana={showFurigana}
                      />
                    </div>
                    <div className="text-base font-extrabold text-[#2d6a4f]">{adv.meaning}</div>
                    <p className="mt-1 text-xs font-medium text-amber-950">★ {adv.tip}</p>
                  </div>

                  <div className="mt-2.5 border-t border-stone-200/70 pt-2 text-xs">
                    <div className="font-jp font-semibold leading-loose text-stone-800">
                      <RubyText
                        segments={segmentJapaneseFurigana(adv.exampleJa)}
                        showFurigana={showFurigana}
                      />
                    </div>
                    <div className="text-stone-500">{adv.exampleVi}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 4: MINI-GAME ĐOÁN TỪ ==================== */}
      {tab === 'quiz' && (
        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-stone-900">
                Thử thách: Nhìn hoạt ảnh &amp; Trục thời gian đoán từ ({VISUAL_QUIZZES.length} câu)
              </h2>
              <p className="mt-0.5 text-sm text-stone-600">
                Chọn đúng Tính từ / Trạng từ tương ứng với hình chuyển động hoặc mốc thời gian.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-800">
                <Award className="h-4 w-4" />
                {correctCount} / {answeredCount} đúng
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {VISUAL_QUIZZES.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              const isCorrect = chosen === q.answerIndex;

              return (
                <div
                  key={q.id}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50/60 p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-stone-600 ring-1 ring-stone-200">
                        Câu {qIdx + 1}
                      </span>
                      {q.clip && <AnimatedMotionClip kind={q.clip} size="sm" />}
                      {q.freqDays !== undefined && (
                        <div className="flex gap-1">
                          {WEEKDAYS.map((d, i) => (
                            <span
                              key={d}
                              className={`flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold ${
                                i < q.freqDays!
                                  ? 'bg-emerald-500 text-white'
                                  : 'bg-white text-stone-400 ring-1 ring-stone-200'
                              }`}
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {q.timelineHighlight && (
                      <div className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-extrabold text-amber-950 ring-1 ring-amber-200">
                        {q.timelineHighlight.label}
                      </div>
                    )}

                    <p className="mt-2.5 text-sm font-bold text-stone-900 sm:text-base">
                      {q.prompt}
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const selected = chosen === oIdx;
                        const rightOpt = q.answerIndex === oIdx;
                        let style =
                          'border-stone-200 bg-white text-stone-800 hover:border-rose-300 hover:bg-rose-50/40';
                        if (answered) {
                          if (rightOpt) {
                            style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                          } else if (selected) {
                            style = 'border-rose-500 bg-rose-50 text-rose-900';
                          } else {
                            style = 'border-stone-200 bg-white/60 text-stone-400';
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => {
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                              speakJapanese(opt.reading.split('・')[0]!);
                            }}
                            className={`font-jp rounded-xl border px-3 py-2 text-left text-sm font-semibold leading-loose transition ${style}`}
                          >
                            <RubyText
                              segments={buildWordRuby(opt.word, opt.reading)}
                              showFurigana={showFurigana}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {answered && (
                    <div
                      className={`mt-3 rounded-xl border px-3 py-2 text-xs leading-relaxed ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                          : 'border-rose-200 bg-rose-50 text-rose-950'
                      }`}
                    >
                      <div className="mb-0.5 flex items-center gap-1 font-bold">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            Chính xác!
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5 text-rose-600" />
                            Chưa đúng — Đáp án là「{q.options[q.answerIndex]?.word}」
                          </>
                        )}
                      </div>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
