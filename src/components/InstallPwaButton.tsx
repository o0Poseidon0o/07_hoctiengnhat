'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, ExternalLink, Laptop, Share, Smartphone, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type PlatformMode = 'hidden' | 'prompt' | 'ios' | 'mac-safari';

export function InstallPwaButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [mode, setMode] = useState<PlatformMode>('hidden');
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);

    if (isStandalone) {
      setMode('hidden');
      return;
    }

    const ua = window.navigator.userAgent;
    const isIos = /iPhone|iPad|iPod/i.test(ua);
    const inApp =
      /Zalo|FBAN|FBAV|Messenger|Instagram|Line|MicroMessenger|Twitter/i.test(ua) ||
      (isIos && !/Safari/i.test(ua));
    const isMacSafari =
      /Macintosh/i.test(ua) && /Safari/i.test(ua) && !/Chrome|Chromium|Edg|Firefox/i.test(ua);

    setIsInAppBrowser(inApp);

    if (isIos) {
      setMode('ios');
    } else if (isMacSafari) {
      setMode('mac-safari');
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setMode('prompt');
    };

    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setMode('hidden');
      setShowGuide(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  if (mode === 'hidden') return null;

  const handleClick = async () => {
    if (mode === 'prompt' && deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setMode('hidden');
      }
      setDeferredPrompt(null);
      return;
    }
    setShowGuide(true);
  };

  const buttonLabel =
    mode === 'ios' ? 'Cài lên iPhone' : mode === 'mac-safari' ? 'Cài lên Mac' : 'Cài App';

  const modalContent =
    showGuide && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-stone-200 bg-white p-5 shadow-2xl sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-[#c83e2b]">
                    {mode === 'ios' ? (
                      <Smartphone className="h-5 w-5" />
                    ) : (
                      <Laptop className="h-5 w-5" />
                    )}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-stone-900">
                      {mode === 'ios'
                        ? 'Cài Nihongo Studio lên iPhone / iPad'
                        : 'Cài Nihongo Studio lên MacBook (Safari)'}
                    </h3>
                    <p className="text-xs text-stone-500">
                      Mở toàn màn hình, học Offline không cần thanh trình duyệt
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Đóng"
                  className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {mode === 'ios' ? (
                <div className="mt-4 space-y-3 text-sm text-stone-700">
                  {isInAppBrowser && (
                    <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-950">
                      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>
                        Bạn đang mở link bên trong ứng dụng (Zalo / Facebook...). Hãy bấm dấu{' '}
                        <strong>•••</strong> ở góc trên bên phải → chọn{' '}
                        <strong>Mở bằng Safari</strong> trước khi làm 2 bước dưới đây nhé!
                      </span>
                    </div>
                  )}

                  <ol className="space-y-2.5">
                    <li className="flex items-start gap-2.5 rounded-xl bg-stone-50 p-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c83e2b] text-xs font-bold text-white">
                        1
                      </span>
                      <span>
                        Mở trang này bằng <strong>Safari</strong> (nếu đang ở Zalo/Facebook thì bấm{' '}
                        <strong>••• → Mở bằng Safari</strong>), sau đó bấm biểu tượng{' '}
                        <span className="inline-flex items-center gap-1 rounded bg-white px-1.5 py-0.5 font-semibold text-sky-700 ring-1 ring-stone-200">
                          <Share className="h-3.5 w-3.5" /> Chia sẻ
                        </span>{' '}
                        ở thanh dưới màn hình.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 rounded-xl bg-stone-50 p-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c83e2b] text-xs font-bold text-white">
                        2
                      </span>
                      <span>
                        Cuộn xuống chọn <strong>“Thêm vào MH chính” (Add to Home Screen)</strong> →
                        bấm <strong>Thêm</strong>. Khi muốn gỡ, chỉ cần nhấn giữ biểu tượng và chọn
                        Xóa.
                      </span>
                    </li>
                  </ol>
                </div>
              ) : (
                <ol className="mt-4 space-y-2.5 text-sm text-stone-700">
                  <li className="flex items-start gap-2.5 rounded-xl bg-stone-50 p-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c83e2b] text-xs font-bold text-white">
                      1
                    </span>
                    <span>
                      Trên thanh menu Safari phía trên, chọn <strong>Tệp (File)</strong> →{' '}
                      <strong>Thêm vào Dock (Add to Dock)</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 rounded-xl bg-stone-50 p-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c83e2b] text-xs font-bold text-white">
                      2
                    </span>
                    <span>
                      Bấm <strong>Thêm (Add)</strong> để chạy như ứng dụng macOS độc lập (hoặc dùng
                      Chrome/Edge để bấm nút Cài App trực tiếp).
                    </span>
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-5 w-full rounded-xl bg-stone-900 py-2.5 text-sm font-semibold text-white hover:bg-stone-800"
              >
                Đã hiểu
              </button>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#c83e2b] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700 sm:text-sm"
      >
        <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <span>{buttonLabel}</span>
      </button>
      {modalContent}
    </>
  );
}
