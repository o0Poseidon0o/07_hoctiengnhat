import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nihongo Studio — Học tiếng Nhật JLPT N5 & N4',
    short_name: 'Nihongo Studio',
    description:
      'Học Từ vựng, Chữ Hán, Ngữ pháp, Số đếm JLPT N5 & N4 với Flashcard FSRS, Ghép câu và hỗ trợ học Offline.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#faf8f5',
    theme_color: '#c83e2b',
    lang: 'vi',
    categories: ['education', 'books'],
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'Ôn Flashcard',
        short_name: 'Flashcard',
        url: '/flashcards',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }],
      },
      {
        name: 'Bản đồ Ngữ pháp',
        short_name: 'Ngữ pháp',
        url: '/grammar',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }],
      },
      {
        name: 'Số đếm & Lượng từ',
        short_name: 'Số đếm',
        url: '/counters',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }],
      },
    ],
  };
}
