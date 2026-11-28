import React, { useEffect } from 'react';
import { useFormaStore, NavTab } from '../store/formaStore';
import { Dumbbell, LayoutDashboard, BookOpen, TrendingUp, User, Timer, Flame, Bell } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

export const Navbar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    activeWorkout, 
    activeCardio, 
    restTimer, 
    tickRestTimer 
  } = useFormaStore();

  // Rest Timer countdown ticker
  useEffect(() => {
    if (!restTimer.isActive) return;
    const interval = setInterval(() => {
      tickRestTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [restTimer.isActive, tickRestTimer]);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'workout', label: 'Workout', icon: <Dumbbell className="w-4 h-4" /> },
    { id: 'library', label: 'Library', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'progress', label: 'Progress', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Top Bar Contract (Desktop & Tablet) */}
      <header className="sticky top-0 z-40 hidden md:flex items-center justify-between gap-8 px-8 py-4 bg-[#08090C]/80 backdrop-blur-xl border-b border-white/10">
        {/* Zone 1: Wordmark */}
        <div 
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 cursor-pointer shrink-0"
        >
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-rose-700 to-rose-950 text-white font-black shadow-lg shadow-rose-950/50">
            F
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            FORMA
          </span>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isActive 
                    ? 'bg-rose-800 text-white shadow-md shadow-rose-900/40' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action / Install */}
        <div className="flex items-center gap-4 shrink-0">
          <PWAInstallButton />
          
          <button 
            onClick={() => setActiveTab('workout')}
            className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-2 text-xs font-medium text-rose-300 transition"
          >
            <Flame className="w-3.5 h-3.5 text-rose-500" />
            <span>Today's Split</span>
          </button>
        </div>
      </header>

      {/* Persistent Dynamic Island Pill (Active Session or Rest Timer) */}
      {(activeWorkout || activeCardio || restTimer.isActive) && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 rounded-full glass-panel px-5 py-2.5 shadow-2xl border border-rose-500/30 animate-fade-in">
          {activeWorkout && (
            <div 
              onClick={() => setActiveTab('workout')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <span className="text-xs font-bold text-white">Active Lift: {activeWorkout.splitTitle}</span>
            </div>
          )}

          {activeCardio && (
            <div 
              onClick={() => setActiveTab('workout')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping" />
              <span className="text-xs font-bold text-white">Active Cardio: {activeCardio.modality}</span>
            </div>
          )}

          {restTimer.isActive && (
            <div className="flex items-center gap-2 border-l border-white/15 pl-4">
              <Timer className="w-4 h-4 text-amber-400 animate-spin" />
              <span className="text-xs font-mono font-bold text-amber-300 tabular-nums">
                Rest: {Math.floor(restTimer.secondsRemaining / 60)}:{(restTimer.secondsRemaining % 60).toString().padStart(2, '0')}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Mobile Header Wordmark */}
      <header className="sticky top-0 z-40 flex md:hidden items-center justify-between px-5 py-3.5 bg-[#08090C]/90 backdrop-blur-xl border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-rose-700 to-rose-950 text-white font-black">
            F
          </div>
          <span className="text-lg font-bold text-white">FORMA</span>
        </div>
        <div className="flex items-center gap-2">
          <PWAInstallButton />
        </div>
      </header>

      {/* Mobile Floating Bottom Pill Dock */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex md:hidden items-center justify-around w-[90%] max-w-md glass-pill py-2 px-3 shadow-2xl border border-white/15 rounded-full">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-full transition-all ${
                isActive ? 'text-rose-400 bg-white/10' : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
