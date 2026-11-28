/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { useFormaStore } from './store/formaStore';
import { Navbar } from './components/Navbar';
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
  }, [themePreset]);

  return (
    <div
      data-theme={themePreset}
      className="min-h-screen vk-canvas text-[#F8FAFC] relative overflow-x-hidden selection:bg-[#C6FF00] selection:text-black"
    >
      {/* Navigation */}
      <Navbar />

      {/* Main Viewport Router */}
      <main className="relative z-10">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'workout' && <WorkoutLogger />}
        {activeTab === 'library' && <ExerciseLibrary />}
        {activeTab === 'progress' && <ProgressAnalytics />}
        {activeTab === 'guide' && <HowToUseGuide />}
        {activeTab === 'profile' && <ProfileSettings />}
      </main>

      {/* Offline Status Toast */}
      <OfflineIndicator />
    </div>
  );
}
