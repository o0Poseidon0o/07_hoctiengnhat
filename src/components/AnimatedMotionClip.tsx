import type { MotionClipKind } from '@/data/visual-words';

export function AnimatedMotionClip({
  kind,
  size = 'md',
}: {
  kind: MotionClipKind;
  size?: 'sm' | 'md';
}) {
  const stroke = '#3b2b22';
  const cls = size === 'sm' ? 'h-16 w-24' : 'h-20 w-28';

  const renderSvg = () => {
    switch (kind) {
      case 'big':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fff7ed" />
            <g className="anim-big">
              <circle cx="56" cy="40" r="24" fill="#e76f51" stroke={stroke} strokeWidth="2.5" />
              <circle cx="48" cy="34" r="3" fill="#fff" />
              <circle cx="64" cy="34" r="3" fill="#fff" />
              <path d="M47 46Q56 53 65 46" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </svg>
        );
      case 'small':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#f0f9ff" />
            <g className="anim-small">
              <circle cx="56" cy="44" r="11" fill="#457b9d" stroke={stroke} strokeWidth="2.2" />
              <circle cx="53" cy="42" r="1.6" fill="#fff" />
              <circle cx="59" cy="42" r="1.6" fill="#fff" />
            </g>
          </svg>
        );
      case 'tall':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#ecfdf5" />
            <rect x="44" y="10" width="24" height="62" rx="4" fill="#2d6a4f" stroke={stroke} strokeWidth="2.2" />
            <g fill="#fef3c7">
              <rect x="49" y="16" width="5" height="6" /><rect x="58" y="16" width="5" height="6" />
              <rect x="49" y="28" width="5" height="6" /><rect x="58" y="28" width="5" height="6" />
              <rect x="49" y="40" width="5" height="6" /><rect x="58" y="40" width="5" height="6" />
            </g>
            <path d="M84 64V16M78 22L84 16L90 22" fill="none" stroke="#c83e2b" strokeWidth="2.5" strokeLinecap="round" className="anim-bounce" />
          </svg>
        );
      case 'short':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#f5f5f4" />
            <rect x="38" y="48" width="36" height="24" rx="4" fill="#a8a29e" stroke={stroke} strokeWidth="2.2" />
            <path d="M84 22V58M78 52L84 58L90 52" fill="none" stroke="#457b9d" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );
      case 'long':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fefce8" />
            <rect x="10" y="34" width="84" height="12" rx="4" fill="#f59e0b" stroke={stroke} strokeWidth="2.2" />
            <polygon points="94,34 104,40 94,46" fill="#fde68a" stroke={stroke} strokeWidth="2" />
          </svg>
        );
      case 'brief':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fefce8" />
            <rect x="36" y="34" width="28" height="12" rx="4" fill="#f59e0b" stroke={stroke} strokeWidth="2.2" />
            <polygon points="64,34 74,40 64,46" fill="#fde68a" stroke={stroke} strokeWidth="2" />
          </svg>
        );
      case 'wide':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#ecfeff" />
            <rect x="10" y="18" width="92" height="44" rx="8" fill="#a5f3fc" stroke={stroke} strokeWidth="2.2" />
            <path d="M26 40H86M32 34L26 40L32 46M80 34L86 40L80 46" fill="none" stroke="#0e7490" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );
      case 'narrow':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#f5f5f4" />
            <rect x="44" y="14" width="24" height="52" rx="6" fill="#e7e5e4" stroke={stroke} strokeWidth="2.2" />
            <path d="M22 40H38M33 35L38 40L33 45M90 40H74M79 35L74 40L79 45" fill="none" stroke="#c83e2b" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        );
      case 'fast':
      case 'adv-sugu':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fef2f2" />
            <line x1="12" y1="62" x2="100" y2="62" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
            <g className="anim-fast">
              <path d="M26 44L78 44L90 54H26Z" fill="#c83e2b" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="12" y1="36" x2="36" y2="36" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="8" y1="44" x2="22" y2="44" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </svg>
        );
      case 'slow':
      case 'adv-yukkuri':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#ecfdf5" />
            <line x1="12" y1="62" x2="100" y2="62" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
            <g className="anim-slow">
              <path d="M36 56C36 40 46 32 58 32C70 32 76 40 76 56Z" fill="#52b788" stroke={stroke} strokeWidth="2.2" />
              <circle cx="80" cy="50" r="6" fill="#95d5b2" stroke={stroke} strokeWidth="2" />
              <circle cx="82" cy="49" r="1.4" fill={stroke} />
            </g>
          </svg>
        );
      case 'heavy':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#f1f5f9" />
            <line x1="14" y1="68" x2="98" y2="68" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <g className="anim-heavy">
              <path d="M46 22C46 14 66 14 66 22" fill="none" stroke={stroke} strokeWidth="4" />
              <polygon points="36,24 76,24 84,60 28,60" fill="#334155" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
              <text x="56" y="47" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">50kg</text>
            </g>
          </svg>
        );
      case 'light':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#f0f9ff" />
            <g className="anim-light">
              <path d="M34 56C44 30 64 16 84 18C80 38 64 52 34 56Z" fill="#7dd3fc" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M30 60L76 24" stroke="#0369a1" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </svg>
        );
      case 'hot':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fff1f2" />
            <circle cx="56" cy="40" r="15" fill="#f97316" stroke={stroke} strokeWidth="2.2" className="anim-glow" />
            <g className="anim-heat" stroke="#e11d48" strokeWidth="2.5" fill="none" strokeLinecap="round">
              <path d="M36 52Q32 42 36 32" />
              <path d="M76 52Q80 42 76 32" />
            </g>
          </svg>
        );
      case 'cold':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#ecfeff" />
            <g className="anim-shiver" stroke="#0284c7" strokeWidth="3" strokeLinecap="round">
              <line x1="56" y1="16" x2="56" y2="64" />
              <line x1="34" y1="28" x2="78" y2="52" />
              <line x1="78" y1="28" x2="34" y2="52" />
              <circle cx="56" cy="40" r="6" fill="#bae6fd" />
            </g>
          </svg>
        );
      case 'bright':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fefce8" />
            <g className="anim-glow">
              <circle cx="56" cy="36" r="16" fill="#facc15" stroke={stroke} strokeWidth="2.2" />
              <g stroke="#eab308" strokeWidth="2.5" strokeLinecap="round">
                <line x1="56" y1="8" x2="56" y2="15" /><line x1="30" y1="36" x2="36" y2="36" />
                <line x1="76" y1="36" x2="82" y2="36" /><line x1="36" y1="18" x2="41" y2="23" />
                <line x1="76" y1="18" x2="71" y2="23" />
              </g>
            </g>
            <rect x="49" y="52" width="14" height="10" rx="3" fill="#94a3b8" stroke={stroke} strokeWidth="2" />
          </svg>
        );
      case 'dark':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#1e293b" />
            <path d="M62 22A16 16 0 1 0 72 50A12 12 0 1 1 62 22Z" fill="#fde047" />
            <circle cx="34" cy="24" r="2" fill="#e2e8f0" />
            <circle cx="82" cy="26" r="2" fill="#e2e8f0" />
          </svg>
        );
      case 'lively':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fff1f2" />
            <g className="anim-bounce">
              <circle cx="34" cy="44" r="11" fill="#fb7185" stroke={stroke} strokeWidth="2" />
              <circle cx="56" cy="34" r="12" fill="#f59e0b" stroke={stroke} strokeWidth="2" />
              <circle cx="78" cy="44" r="11" fill="#34d399" stroke={stroke} strokeWidth="2" />
            </g>
          </svg>
        );
      case 'quiet':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#f0fdf4" />
            <path d="M18 46Q38 38 56 46T94 46" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            <circle cx="56" cy="28" r="7" fill="#a7f3d0" stroke="#059669" strokeWidth="2" />
          </svg>
        );
      case 'new':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fefce8" />
            <rect x="34" y="20" width="44" height="40" rx="10" fill="#38bdf8" stroke={stroke} strokeWidth="2.2" />
            <path d="M84 14L87 22L95 25L87 28L84 36L81 28L73 25L81 22Z" fill="#facc15" className="anim-glow" />
          </svg>
        );
      case 'old':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#f5f5f4" />
            <rect x="34" y="20" width="44" height="40" rx="6" fill="#d6d3d1" stroke="#78716c" strokeWidth="2.2" strokeDasharray="5 3" />
            <path d="M44 34L66 48M44 48L58 34" stroke="#78716c" strokeWidth="2" />
          </svg>
        );
      case 'expensive':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fffbeb" />
            <g className="anim-bounce">
              <circle cx="38" cy="46" r="14" fill="#fbbf24" stroke={stroke} strokeWidth="2" />
              <circle cx="56" cy="38" r="14" fill="#f59e0b" stroke={stroke} strokeWidth="2" />
              <circle cx="74" cy="46" r="14" fill="#fbbf24" stroke={stroke} strokeWidth="2" />
              <text x="56" y="43" textAnchor="middle" fill={stroke} fontSize="14" fontWeight="bold">¥¥¥</text>
            </g>
          </svg>
        );
      case 'cheap':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#ecfdf5" />
            <circle cx="56" cy="42" r="15" fill="#6ee7b7" stroke={stroke} strokeWidth="2.2" />
            <text x="56" y="47" textAnchor="middle" fill={stroke} fontSize="15" fontWeight="bold">¥</text>
          </svg>
        );
      case 'easy':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#ecfdf5" />
            <circle cx="56" cy="40" r="20" fill="#34d399" stroke={stroke} strokeWidth="2.2" />
            <polyline points="46,40 53,47 67,33" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'hard':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fef2f2" />
            <path d="M24 54Q38 18 52 50T82 24" fill="none" stroke="#c83e2b" strokeWidth="3.5" strokeLinecap="round" />
            <text x="86" y="54" fill="#c83e2b" fontSize="22" fontWeight="bold">?</text>
          </svg>
        );
      case 'adv-dandan':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#ecfdf5" />
            <rect x="18" y="50" width="14" height="18" rx="3" fill="#a7f3d0" stroke={stroke} strokeWidth="1.8" />
            <rect x="38" y="38" width="14" height="30" rx="3" fill="#6ee7b7" stroke={stroke} strokeWidth="1.8" />
            <rect x="58" y="26" width="14" height="42" rx="3" fill="#34d399" stroke={stroke} strokeWidth="1.8" />
            <rect x="78" y="14" width="14" height="54" rx="3" fill="#059669" stroke={stroke} strokeWidth="1.8" className="anim-gradual" />
          </svg>
        );
      case 'adv-kyuuni':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fef2f2" />
            <rect x="18" y="56" width="14" height="12" rx="3" fill="#cbd5e1" />
            <rect x="38" y="56" width="14" height="12" rx="3" fill="#cbd5e1" />
            <rect x="58" y="56" width="14" height="12" rx="3" fill="#cbd5e1" />
            <rect x="78" y="12" width="16" height="56" rx="3" fill="#c83e2b" stroke={stroke} strokeWidth="2" className="anim-sudden" />
          </svg>
        );
      case 'adv-zutto':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#eff6ff" />
            <line x1="12" y1="40" x2="94" y2="40" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
            <polyline points="86,32 96,40 86,48" fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'adv-mou':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#ecfdf5" />
            <line x1="56" y1="16" x2="56" y2="64" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 3" />
            <circle cx="82" cy="40" r="14" fill="#10b981" stroke={stroke} strokeWidth="2.2" />
            <polyline points="76,40 80,44 88,36" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'adv-mada':
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fffbeb" />
            <line x1="68" y1="16" x2="68" y2="64" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 3" />
            <circle cx="34" cy="40" r="13" fill="#f59e0b" stroke={stroke} strokeWidth="2.2" className="anim-slow" />
          </svg>
        );
      case 'adv-yatto':
      default:
        return (
          <svg viewBox="0 0 112 80" className={cls}>
            <rect width="112" height="80" rx="14" fill="#fefce8" />
            <polygon points="14,66 64,20 98,66" fill="#d4a373" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="64" y1="20" x2="64" y2="8" stroke={stroke} strokeWidth="2.5" />
            <polygon points="64,8 82,13 64,18" fill="#c83e2b" className="anim-bounce" />
          </svg>
        );
    }
  };

  return <div className="shrink-0 overflow-hidden rounded-xl border border-stone-200/80 shadow-2xs">{renderSvg()}</div>;
}
