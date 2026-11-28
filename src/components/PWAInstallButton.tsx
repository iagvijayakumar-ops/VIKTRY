import React, { useEffect, useState } from 'react';
import { Download, WifiOff, Smartphone, Check, Copy, Terminal, Share, PlusSquare, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PWAInstallButton: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowModal(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
      return;
    }
    setShowModal(true);
  };

  const copyAppUrl = () => {
    navigator.clipboard.writeText(window.location.origin);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const copyApkCommand = () => {
    navigator.clipboard.writeText('npm run build && npx cap sync android && npx cap open android');
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  if (isInstalled) return null;

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        style={{
          backgroundColor: 'var(--accent-primary)',
          color: 'var(--text-on-accent)',
          borderRadius: 'var(--radius-control)'
        }}
        className="min-h-[38px] flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold shadow-md hover:opacity-90 active:scale-95 transition whitespace-nowrap"
      >
        <Download className="w-3.5 h-3.5" />
        <span>{deferredPrompt ? 'Install VIJTRY' : isIOS ? 'Install on iOS' : 'Install App'}</span>
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-md glass-panel p-6 shadow-2xl text-left space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    color: 'var(--accent-primary)',
                    borderRadius: 'var(--radius-control)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>
                    Install VIJTRY Mobile App
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Own the rep. Claim the victory. • Offline PWA &amp; Android APK
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {deferredPrompt && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-2xl bg-[#C6FF00] text-black font-extrabold text-sm shadow-lg"
              >
                <Download className="w-4 h-4" />
                1-Tap Native Install Now
              </button>
            )}

            {/* Open on Phone Link */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C6FF00]">
                1. Open Directly on Your Phone
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Copy the live VIJTRY app link below and open it in <strong>Chrome (Android)</strong> or <strong>Safari (iPhone)</strong>:
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={typeof window !== 'undefined' ? window.location.origin : ''}
                  className="flex-1 rounded-xl bg-black/50 border border-white/10 px-3 py-2 text-xs font-mono text-slate-200"
                />
                <button
                  type="button"
                  onClick={copyAppUrl}
                  className="min-h-[38px] px-3 py-2 rounded-xl bg-[#C6FF00] text-black text-xs font-extrabold flex items-center gap-1.5 shrink-0"
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedUrl ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* iOS & Android Home Screen Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Share className="w-3.5 h-3.5 text-[#00E5FF]" />
                  iPhone / iOS Safari
                </div>
                <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside">
                  <li>Tap <strong>Share</strong> in Safari bar</li>
                  <li>Tap <strong>Add to Home Screen</strong></li>
                  <li>Launch <strong>VIJTRY</strong> full-screen</li>
                </ol>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <PlusSquare className="w-3.5 h-3.5 text-[#C6FF00]" />
                  Android Chrome
                </div>
                <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside">
                  <li>Tap browser <strong>⋮ Menu</strong></li>
                  <li>Tap <strong>Install App</strong></li>
                  <li>Runs standalone offline</li>
                </ol>
              </div>
            </div>

            {/* Capacitor Native Android APK Packaging */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Terminal className="w-3.5 h-3.5 text-[#C6FF00]" />
                  Native Android APK (Capacitor 8)
                </span>
                <button
                  type="button"
                  onClick={copyApkCommand}
                  className="text-[11px] font-bold text-[#C6FF00] hover:underline flex items-center gap-1"
                >
                  {copiedCmd ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedCmd ? 'Copied' : 'Copy Cmd'}
                </button>
              </div>
              <code className="block rounded-xl bg-black/60 p-2.5 text-[11px] font-mono text-slate-300 overflow-x-auto">
                npm run build &amp;&amp; npx cap sync android &amp;&amp; npx cap open android
              </code>
              <p className="text-[11px] text-slate-400">
                App ID: <span className="font-mono text-slate-300">com.vijtry.app</span> • All 139 exercise GIFs bundled locally for zero-signal gym floors.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="w-full min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/15 py-2.5 text-xs font-extrabold text-white transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6 left-4 z-50 flex items-center gap-2 rounded-2xl bg-amber-600/95 backdrop-blur-md px-4 py-2 text-xs font-semibold text-white shadow-2xl border border-amber-400/30">
      <WifiOff className="w-4 h-4" />
      Offline Mode — Local VIJTRY workout cache active
    </div>
  );
};
