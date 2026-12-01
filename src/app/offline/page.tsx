import Link from 'next/link';
import { BookOpen, Home, Layers, WifiOff } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-xl py-12">
      <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-[#c83e2b]">
          <WifiOff className="h-7 w-7" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-stone-900">Bạn đang ngoại tuyến</h1>
        <p className="mt-2 text-sm leading-relaxed text-stone-600">
          Trang này chưa được tải sẵn vào bộ nhớ máy. Bạn vẫn có thể mở lại các bài học đã tải
          trước đó, ôn Flashcard hoặc xem bảng Ngữ pháp &amp; Số đếm đã lưu.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-stone-800"
          >
            <Home className="h-4 w-4" />
            Về Trang chủ
          </Link>
          <Link
            href="/flashcards"
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-100"
          >
            <Layers className="h-4 w-4 text-rose-600" />
            Ôn Flashcard
          </Link>
          <Link
            href="/grammar"
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-100"
          >
            <BookOpen className="h-4 w-4 text-emerald-600" />
            Ngữ pháp
          </Link>
        </div>
      </div>
    </div>
  );
}
