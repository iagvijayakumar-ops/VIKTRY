/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useFormaStore } from './store/formaStore';
import { Navbar, MobileBottomNav } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { WorkoutLogger } from './components/WorkoutLogger';
import { ExerciseLibrary } from './components/ExerciseLibrary';
import { ProgressAnalytics } from './components/ProgressAnalytics';
import { HowToUseGuide } from './components/HowToUseGuide';
import { ProfileSettings } from './components/ProfileSettings';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { Smartphone, Maximize2, BatteryCharging, Wifi, Signal } from 'lucide-react';

export default function App() {
  const { activeTab, themePreset } = useFormaStore();
  // Default to Mobile App Shell mode so desktop preview immediately feels like a native handheld app
  const [mobileShellMode, setMobileShellMode] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<string>(() => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themePreset);
  }, [themePreset]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      data-theme={themePreset}
      className="min-h-screen vk-canvas text-[#F8FAFC] relative overflow-x-hidden selection:bg-[#C6FF00] selection:text-black flex flex-col items-center justify-start"
    >
      {/* Desktop Ambient Toolbar to toggle Mobile Handheld Shell vs Expanded View */}
      <div className="hidden md:flex w-full max-w-6xl items-center justify-between px-6 py-2.5 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#C6FF00]" />
          <span className="font-bold text-white">VIKTRY Mobile App OS</span>
          <span className="text-slate-500">•</span>
          <span>Android &amp; iOS Standalone PWA</span>
        </div>
        <div className="flex items-center gap-2.5">
          <PWAInstallButton />
          <button
            type="button"
            onClick={() => setMobileShellMode((prev) => !prev)}
            className="min-h-[36px] flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-bold text-slate-200 transition"
          >
            {mobileShellMode ? (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-[#C6FF00]" />
                <span>Expand to Desktop View</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5 text-[#C6FF00]" />
                <span>Switch to Mobile App Shell</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Mobile App Container (440px Phone Shell when mobileShellMode is active on Desktop, 100% Native Fullscreen on Mobile Devices) */}
      <div
        className={
          mobileShellMode
            ? 'w-full md:max-w-[440px] md:my-1 md:rounded-[44px] md:border-[6px] md:border-white/15 md:shadow-[0_25px_90px_rgba(0,0,0,0.85)] vk-canvas min-h-screen md:min-h-[840px] md:max-h-[90vh] md:overflow-y-auto md:overflow-x-hidden relative flex flex-col'
            : 'w-full min-h-screen relative flex flex-col'
        }
      >
        {/* Simulated Native Mobile Status Bar on Desktop Mobile Shell */}
        {mobileShellMode && (
          <div className="hidden md:flex sticky top-0 z-50 items-center justify-between px-6 pt-2 pb-1 bg-black/90 backdrop-blur-xl text-[11px] font-mono font-bold text-slate-300 select-none shrink-0">
            <span>{currentTime}</span>
            <div className="w-20 h-4 rounded-full bg-black border border-white/10 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#C6FF00]/60 mr-2" />
            </div>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3 h-3 text-white" />
              <Wifi className="w-3 h-3 text-white" />
              <BatteryCharging className="w-3.5 h-3.5 text-[#C6FF00]" />
            </div>
          </div>
        )}

        {/* Top Sticky App Bar & Dynamic Island */}
        <Navbar forceMobileLayout={mobileShellMode} />

        {/* Main Viewport Router */}
        <main className="relative z-10 flex-1 pb-6">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'workout' && <WorkoutLogger />}
          {activeTab === 'library' && <ExerciseLibrary />}
          {activeTab === 'progress' && <ProgressAnalytics />}
          {activeTab === 'guide' && <HowToUseGuide />}
          {activeTab === 'profile' && <ProfileSettings />}
        </main>

        {/* Bottom Thumb-Zone Navigation Dock */}
        <MobileBottomNav forceMobileLayout={mobileShellMode} />
      </div>

      {/* Offline Status Toast */}
      <OfflineIndicator />
    </div>
  );
}
