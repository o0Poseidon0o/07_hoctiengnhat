import type { Metadata } from 'next';
import { VisualWordsExplorer } from '@/components/VisualWordsExplorer';

export const metadata: Metadata = {
  title: 'Tính từ, Trạng từ & Thời gian trực quan — Nihongo Studio',
  description:
    'Học nhanh Tính từ đối lập, Trạng từ tần suất/mức độ và Trục Thời gian (Hôm qua, Hôm nay, Tuần tới...) bằng clip động 60fps siêu nhẹ, hoạt động 100% offline.',
};

export default function VisualsPage() {
  return (
    <div className="py-2">
      <VisualWordsExplorer />
    </div>
  );
}
