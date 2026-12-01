import { getKanjiVisual, type KanjiPictographKind } from '@/data/kanji-visuals';

function PictographSvg({ kind }: { kind: KanjiPictographKind }) {
  const stroke = '#3b2b22';
  switch (kind) {
    case 'sun':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <circle cx="32" cy="32" r="13" fill="#ffb703" stroke={stroke} strokeWidth="2.5" />
          <g stroke="#e76f51" strokeWidth="2.8" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="13" /><line x1="32" y1="51" x2="32" y2="58" />
            <line x1="6" y1="32" x2="13" y2="32" /><line x1="51" y1="32" x2="58" y2="32" />
            <line x1="14" y1="14" x2="19" y2="19" /><line x1="45" y1="45" x2="50" y2="50" />
            <line x1="50" y1="14" x2="45" y2="19" /><line x1="19" y1="45" x2="14" y2="50" />
          </g>
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M40 12A20 20 0 1 0 52 44A15 15 0 1 1 40 12Z" fill="#ffd166" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="46" cy="20" r="2.5" fill="#457b9d" />
          <circle cx="52" cy="28" r="2" fill="#457b9d" />
        </svg>
      );
    case 'fire':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M32 8C38 18 48 24 48 38C48 48 41 56 32 56C23 56 16 48 16 38C16 28 24 22 26 14C29 19 30 22 32 8Z" fill="#e76f51" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 28C36 34 40 38 40 45C40 50 36 54 32 54C28 54 24 50 24 45C24 39 29 35 32 28Z" fill="#ffd166" />
        </svg>
      );
    case 'water':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M32 10C32 10 16 30 16 41C16 50 23 56 32 56C41 56 48 50 48 41C48 30 32 10 32 10Z" fill="#4cc9f0" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 41C24 45 27 49 32 49" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'rain':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M18 34H47C52 34 55 30 55 26C55 22 51 18 47 18C45 12 39 9 33 10C28 11 24 15 23 19C17 19 12 23 12 28C12 32 15 34 18 34Z" fill="#a8dadc" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <g stroke="#219ebc" strokeWidth="3" strokeLinecap="round">
            <line x1="21" y1="41" x2="18" y2="52" />
            <line x1="33" y1="41" x2="30" y2="52" />
            <line x1="45" y1="41" x2="42" y2="52" />
          </g>
        </svg>
      );
    case 'mountain':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <polygon points="8,52 24,24 36,42 46,28 56,52" fill="#52b788" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="20,31 24,24 28,31" fill="#ffffff" />
          <polygon points="42,34 46,28 50,34" fill="#ffffff" />
        </svg>
      );
    case 'river':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <g fill="none" stroke="#219ebc" strokeWidth="4.5" strokeLinecap="round">
            <path d="M18 10C18 24 14 38 14 54" />
            <path d="M33 10C33 24 31 38 31 54" />
            <path d="M48 10C48 24 46 38 46 54" />
          </g>
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="28" y="34" width="8" height="22" rx="2" fill="#9c6644" stroke={stroke} strokeWidth="2.5" />
          <circle cx="32" cy="24" r="16" fill="#52b788" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'forest':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="17" y="38" width="6" height="16" fill="#9c6644" stroke={stroke} strokeWidth="2" />
          <circle cx="20" cy="30" r="11" fill="#74c69d" stroke={stroke} strokeWidth="2" />
          <rect x="41" y="38" width="6" height="16" fill="#9c6644" stroke={stroke} strokeWidth="2" />
          <circle cx="44" cy="30" r="11" fill="#74c69d" stroke={stroke} strokeWidth="2" />
          <rect x="29" y="30" width="6" height="24" fill="#9c6644" stroke={stroke} strokeWidth="2" />
          <circle cx="32" cy="21" r="12" fill="#2d6a4f" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'rest':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="40" y="30" width="8" height="24" fill="#9c6644" stroke={stroke} strokeWidth="2.2" />
          <circle cx="44" cy="22" r="13" fill="#52b788" stroke={stroke} strokeWidth="2.2" />
          <circle cx="20" cy="32" r="6" fill="#ffd6a5" stroke={stroke} strokeWidth="2.2" />
          <path d="M14 54L18 40L26 42L24 54" fill="#457b9d" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <line x1="32" y1="34" x2="32" y2="56" stroke="#2d6a4f" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="32" cy="18" r="8" fill="#f4978e" stroke={stroke} strokeWidth="2" />
          <circle cx="44" cy="26" r="8" fill="#f4978e" stroke={stroke} strokeWidth="2" />
          <circle cx="20" cy="26" r="8" fill="#f4978e" stroke={stroke} strokeWidth="2" />
          <circle cx="25" cy="36" r="8" fill="#f4978e" stroke={stroke} strokeWidth="2" />
          <circle cx="39" cy="36" r="8" fill="#f4978e" stroke={stroke} strokeWidth="2" />
          <circle cx="32" cy="27" r="7" fill="#ffd166" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'field':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="12" y="12" width="40" height="40" rx="5" fill="#95d5b2" stroke={stroke} strokeWidth="2.8" />
          <line x1="32" y1="12" x2="32" y2="52" stroke={stroke} strokeWidth="2.5" />
          <line x1="12" y1="32" x2="52" y2="32" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'earth':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M10 48H54L48 34H16Z" fill="#d4a373" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="32" y1="16" x2="32" y2="36" stroke="#2d6a4f" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="25" cy="22" rx="7" ry="4" transform="rotate(-25 25 22)" fill="#52b788" stroke={stroke} strokeWidth="2" />
          <ellipse cx="39" cy="22" rx="7" ry="4" transform="rotate(25 39 22)" fill="#52b788" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'person':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <circle cx="32" cy="18" r="9" fill="#ffd6a5" stroke={stroke} strokeWidth="2.5" />
          <path d="M18 54C18 38 23 32 32 32C41 32 46 38 46 54Z" fill="#e76f51" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M8 32C15 18 24 14 32 14C40 14 49 18 56 32C49 46 40 50 32 50C24 50 15 46 8 32Z" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <circle cx="32" cy="32" r="10" fill="#457b9d" stroke={stroke} strokeWidth="2.5" />
          <circle cx="32" cy="32" r="4" fill="#1d3557" />
        </svg>
      );
    case 'ear':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M24 22C24 13 38 11 43 19C48 27 41 35 37 40C35 43 36 52 29 52C23 52 22 46 22 42" fill="#ffd6a5" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M30 24C34 23 36 28 33 33" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'mouth':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="12" y="16" width="40" height="28" rx="10" fill="#fff5f5" stroke={stroke} strokeWidth="2.5" />
          <polygon points="24,44 32,44 22,54" fill="#fff5f5" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="20" y1="26" x2="44" y2="26" stroke="#c83e2b" strokeWidth="3" strokeLinecap="round" />
          <line x1="20" y1="34" x2="36" y2="34" stroke="#c83e2b" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'hand':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M20 34V18A3 3 0 0 1 26 18V30M26 30V14A3 3 0 0 1 32 14V30M32 30V15A3 3 0 0 1 38 15V31M38 31V20A3 3 0 0 1 44 20V38C44 47 38 54 30 54C22 54 16 48 16 40V32A3 3 0 0 1 20 34Z" fill="#ffd6a5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'foot':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M14 48L24 32L34 36L46 22" fill="none" stroke="#2d6a4f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="38,22 46,22 46,30" fill="none" stroke="#2d6a4f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14" cy="48" r="5" fill="#c83e2b" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M32 54C32 54 10 40 10 24C10 16 16 11 23 11C27 11 30 13 32 17C34 13 37 11 41 11C48 11 54 16 54 24C54 40 32 54 32 54Z" fill="#e63946" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'gate':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="12" y="14" width="16" height="40" rx="2" fill="#d4a373" stroke={stroke} strokeWidth="2.5" />
          <rect x="36" y="14" width="16" height="40" rx="2" fill="#d4a373" stroke={stroke} strokeWidth="2.5" />
          <line x1="8" y1="14" x2="56" y2="14" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M14 34L20 20H44L50 34Z" fill="#a8dadc" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="10" y="32" width="44" height="14" rx="4" fill="#c83e2b" stroke={stroke} strokeWidth="2.5" />
          <circle cx="20" cy="48" r="6" fill="#2b2d42" stroke={stroke} strokeWidth="2" />
          <circle cx="44" cy="48" r="6" fill="#2b2d42" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'money':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <circle cx="32" cy="32" r="21" fill="#ffd166" stroke={stroke} strokeWidth="2.5" />
          <path d="M24 20L32 30L40 20M32 30V46M24 34H40M24 40H40" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'food':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M12 34H52C52 46 43 52 32 52C21 52 12 46 12 34Z" fill="#e76f51" stroke={stroke} strokeWidth="2.5" />
          <path d="M18 34C18 24 24 20 32 20C40 20 46 24 46 34Z" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <line x1="20" y1="14" x2="48" y2="24" stroke="#9c6644" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'house':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <polygon points="8,30 32,10 56,30" fill="#c83e2b" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="16" y="30" width="32" height="24" fill="#fff7ec" stroke={stroke} strokeWidth="2.5" />
          <rect x="27" y="40" width="10" height="14" fill="#d4a373" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M10 18C18 14 26 16 32 20C38 16 46 14 54 18V48C46 44 38 46 32 50C26 46 18 44 10 48Z" fill="#ffffff" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="32" y1="20" x2="32" y2="50" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <circle cx="32" cy="32" r="21" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <line x1="32" y1="32" x2="32" y2="18" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="32" x2="43" y2="36" stroke="#c83e2b" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'direction':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <circle cx="32" cy="32" r="21" fill="#eef2ff" stroke={stroke} strokeWidth="2.5" />
          <polygon points="32,14 38,32 32,29 26,32" fill="#c83e2b" />
          <polygon points="32,50 26,32 32,35 38,32" fill="#457b9d" />
        </svg>
      );
    case 'animal':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <ellipse cx="30" cy="34" rx="18" ry="12" fill="#f4a261" stroke={stroke} strokeWidth="2.5" />
          <polygon points="46,34 56,24 56,44" fill="#e76f51" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="22" cy="31" r="2.5" fill={stroke} />
        </svg>
      );
    case 'strength':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M16 44C16 32 24 24 34 24C42 24 48 28 48 36C48 44 40 48 28 48H16Z" fill="#ffd6a5" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M22 28L26 14H36L32 24" fill="#ffd6a5" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M40 16L44 10M48 20L54 18" stroke="#c83e2b" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'sky':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M16 42H48C53 42 56 38 56 34C56 29 52 26 48 26C46 19 40 16 34 17C29 18 25 22 24 27C17 27 12 31 12 36C12 40 14 42 16 42Z" fill="#ffffff" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="48" cy="18" r="6" fill="#ffd166" />
        </svg>
      );
    case 'number':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="12" y="14" width="40" height="36" rx="8" fill="#fef3c7" stroke={stroke} strokeWidth="2.5" />
          <line x1="20" y1="24" x2="44" y2="24" stroke="#c83e2b" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="20" y1="32" x2="44" y2="32" stroke="#2d6a4f" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="20" y1="40" x2="36" y2="40" stroke="#457b9d" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function KanjiVisual({
  char,
  hanViet,
  firstMeaning,
}: {
  char: string;
  hanViet: string;
  firstMeaning?: string;
}) {
  const visual = getKanjiVisual(char, hanViet, firstMeaning);
  return (
    <div className="mt-3 flex items-center gap-3 rounded-xl border border-amber-200/80 bg-amber-50/60 p-2.5">
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-stone-200/80 ${visual.bg} shadow-2xs`}
        aria-hidden="true"
      >
        <PictographSvg kind={visual.kind} />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
          Hình tượng &amp; Mẹo nhớ
        </div>
        <p className="mt-0.5 text-xs font-medium leading-relaxed text-stone-800 sm:text-[13px]">
          {visual.mnemonic}
        </p>
      </div>
    </div>
  );
}
