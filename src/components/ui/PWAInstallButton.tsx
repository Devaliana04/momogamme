import React, { useState } from 'react';
import { Download, WifiOff } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-2xl bg-[#FF5C9E] px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#e84a8c] transition whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-4 h-4" />
        Pasang Aplikasi
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#FFB3D6] bg-white px-3.5 py-2 text-xs font-bold text-[#6B2142] hover:bg-[#FFF0F7] transition whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Pasang di iPad/iPhone
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border-4 border-[#FFD1E8]">
              <h3 className="text-lg font-bold text-[#3B2645]">
                Pasang Momo Adventure di iPhone / iPad
              </h3>
              <p className="mt-2 text-sm text-[#6B4E77] leading-relaxed">
                1. Ketuk tombol <strong>Bagikan (Share)</strong> di Safari.<br />
                2. Pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong> untuk bermain offline.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-2xl bg-[#FF5C9E] py-2.5 text-sm font-bold text-white hover:bg-[#e84a8c] cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-2xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-white shadow-lg">
      <WifiOff className="w-4 h-4" />
      Mode Offline — Game tetap bisa dimainkan!
    </div>
  );
};
