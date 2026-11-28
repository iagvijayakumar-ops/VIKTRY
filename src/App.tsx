/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useFormaStore } from './store/formaStore';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { WorkoutLogger } from './components/WorkoutLogger';
import { ExerciseLibrary } from './components/ExerciseLibrary';
import { ProgressAnalytics } from './components/ProgressAnalytics';
import { ProfileSettings } from './components/ProfileSettings';
import { OfflineIndicator } from './components/PWAInstallButton';

export default function App() {
  const { activeTab } = useFormaStore();

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F7E7D9] relative overflow-x-hidden selection:bg-rose-900 selection:text-white">
      {/* Ambient Background Mesh */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-rose-950/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-blue-950/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Navigation */}
      <Navbar />

      {/* Main Viewport Router */}
      <main className="relative z-10">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'workout' && <WorkoutLogger />}
        {activeTab === 'library' && <ExerciseLibrary />}
        {activeTab === 'progress' && <ProgressAnalytics />}
        {activeTab === 'profile' && <ProfileSettings />}
      </main>

      {/* Offline Status Toast */}
      <OfflineIndicator />
    </div>
  );
}
