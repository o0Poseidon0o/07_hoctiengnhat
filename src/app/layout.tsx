import type { Metadata, Viewport } from 'next';
import { Navbar } from '@/components/Navbar';
import { PwaProvider } from '@/components/PwaProvider';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#c83e2b',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Nihongo Studio — Học tiếng Nhật JLPT N5 & N4',
  description:
    'Học Từ vựng, Chữ Hán, Ngữ pháp, Số đếm tiếng Nhật JLPT N5 & N4 với Flashcard FSRS, Ghép câu và chế độ học Offline.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Nihongo Studio',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-screen antialiased selection:bg-amber-200/70">
        <Navbar />
        <PwaProvider />
        <main className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
