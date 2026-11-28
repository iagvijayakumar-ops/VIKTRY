/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { useFormaStore } from './store/formaStore';
import { Navbar, BottomNav } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { WorkoutLogger } from './components/WorkoutLogger';
import { ExerciseLibrary } from './components/ExerciseLibrary';
import { ProgressAnalytics } from './components/ProgressAnalytics';
import { HowToUseGuide } from './components/HowToUseGuide';
import { ProfileSettings } from './components/ProfileSettings';
import { OfflineIndicator } from './components/PWAInstallButton';

export default function App() {
  const { activeTab, themePreset } = useFormaStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themePreset);
    try {
      localStorage.setItem('vijtry_theme', themePreset);
    } catch {
      // ignore storage errors
    }
  }, [themePreset]);

  return (
    <div
      data-theme={themePreset}
      className="min-h-screen vk-canvas relative overflow-x-hidden"
    >
      {/* Desktop Fixed Left Sidebar & Mobile Compact Top Bar */}
      <Navbar />

      {/* Main Scrollable Viewport Container (offset by left sidebar on desktop and padded above static BottomNav on mobile) */}
      <main className="relative z-10 md:pl-64 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-12">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'workout' && <WorkoutLogger />}
        {activeTab === 'library' && <ExerciseLibrary />}
        {activeTab === 'progress' && <ProgressAnalytics />}
        {activeTab === 'guide' && <HowToUseGuide />}
        {activeTab === 'profile' && <ProfileSettings />}
      </main>

      {/* Strictly Static Viewport-Locked Mobile Bottom Navigation Bar (Outside any transformed or scrolling parent) */}
      <BottomNav />

      {/* Offline Status Toast positioned above static bottom bar */}
      <OfflineIndicator />
    </div>
  );
}
