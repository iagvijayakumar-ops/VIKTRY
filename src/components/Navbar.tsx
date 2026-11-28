import React, { useEffect } from 'react';
import { useFormaStore, NavTab } from '../store/formaStore';
import {
  Dumbbell,
  LayoutDashboard,
  BookOpen,
  TrendingUp,
  User,
  Timer,
  HelpCircle,
  X
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { ViktryLogo } from './ViktryLogo';

interface NavbarProps {
  forceMobileLayout?: boolean;
}

export const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Home', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'workout', label: 'Workout', icon: <Dumbbell className="w-4 h-4" /> },
  { id: 'library', label: 'Library', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'progress', label: 'Progress', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'guide', label: 'Guide', icon: <HelpCircle className="w-4 h-4" /> },
  { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> }
];

export const Navbar: React.FC<NavbarProps> = ({ forceMobileLayout = false }) => {
  const {
    activeTab,
    setActiveTab,
    activeWorkout,
    activeCardio,
    restTimer,
    tickRestTimer,
    adjustRestTimer,
    stopRestTimer
  } = useFormaStore();

  // Rest Timer countdown ticker
  useEffect(() => {
    if (!restTimer.isActive) return;
    const interval = setInterval(() => {
      tickRestTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [restTimer.isActive, tickRestTimer]);

  const handleTabSelect = (id: NavTab) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
    setActiveTab(id);
  };

  return (
    <>
      {/* Desktop Top Bar Contract (only shown when not in Mobile App Shell mode) */}
      {!forceMobileLayout && (
        <header className="sticky top-0 z-40 hidden md:flex items-center justify-between gap-8 px-8 py-3.5 bg-black/80 backdrop-blur-xl border-b border-white/10">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleTabSelect('dashboard')}
            className="cursor-pointer shrink-0 text-left"
          >
            <ViktryLogo size="md" />
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabSelect(item.id)}
                  className={`min-h-[40px] flex items-center gap-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 py-1 ${
                    isActive
                      ? 'text-white border-[#C6FF00]'
                      : 'text-slate-400 border-transparent hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => handleTabSelect('workout')}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#C6FF00] text-black text-xs font-extrabold whitespace-nowrap shrink-0 hover:opacity-90 transition"
            >
              Start Workout
            </button>
          </div>
        </header>
      )}

      {/* Mobile Compact Sticky Top App Bar (52px height — <=15% total sticky cap) */}
      <header
        className={`sticky top-0 z-40 ${
          forceMobileLayout ? 'flex' : 'flex md:hidden'
        } items-center justify-between px-4 h-13 bg-black/85 backdrop-blur-xl border-b border-white/10 shrink-0`}
      >
        <button
          type="button"
          onClick={() => handleTabSelect('dashboard')}
          className="flex items-center gap-2 min-h-[44px]"
        >
          <ViktryLogo size="sm" />
        </button>

        <div className="flex items-center gap-2">
          <PWAInstallButton />
          <button
            type="button"
            onClick={() => handleTabSelect('guide')}
            className={`min-h-[38px] px-2.5 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
              activeTab === 'guide'
                ? 'bg-[#C6FF00] text-black border-[#C6FF00]'
                : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            Guide
          </button>
        </div>
      </header>

      {/* Persistent Dynamic Island Pill (Active Session or Rest Timer with -15s / +30s / Skip) */}
      {(activeWorkout || activeCardio || restTimer.isActive) && (
        <div className="sticky top-14 z-50 mx-auto my-1.5 flex flex-wrap items-center justify-center gap-3 rounded-2xl glass-panel px-4 py-2 shadow-2xl border border-[#C6FF00]/40 max-w-[92%]">
          {activeWorkout && (
            <button
              type="button"
              onClick={() => handleTabSelect('workout')}
              className="flex items-center gap-2 text-xs font-bold text-white whitespace-nowrap"
            >
              <span className="text-[#C6FF00]">●</span>
              <span>Active: {activeWorkout.splitTitle}</span>
            </button>
          )}

          {activeCardio && (
            <button
              type="button"
              onClick={() => handleTabSelect('workout')}
              className="flex items-center gap-2 text-xs font-bold text-[#00E5FF] whitespace-nowrap"
            >
              <span>Cardio: {activeCardio.modality}</span>
            </button>
          )}

          {restTimer.isActive && (
            <div className="flex items-center gap-2 pl-2 border-l border-white/15">
              <Timer className="w-4 h-4 text-[#C6FF00]" />
              <span className="text-xs font-mono font-extrabold text-[#C6FF00] tabular-nums">
                {Math.floor(restTimer.secondsRemaining / 60)}:
                {(restTimer.secondsRemaining % 60).toString().padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => adjustRestTimer(-15)}
                className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[10px] font-mono font-bold text-white"
              >
                -15s
              </button>
              <button
                type="button"
                onClick={() => adjustRestTimer(30)}
                className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[10px] font-mono font-bold text-white"
              >
                +30s
              </button>
              <button
                type="button"
                onClick={stopRestTimer}
                className="p-1 rounded bg-white/10 hover:bg-rose-500/30 text-slate-300 hover:text-white"
                title="Skip Rest"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export const MobileBottomNav: React.FC<NavbarProps> = ({ forceMobileLayout = false }) => {
  const { activeTab, setActiveTab } = useFormaStore();

  const handleTabSelect = (id: NavTab) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
    setActiveTab(id);
  };

  return (
    <nav
      className={`${
        forceMobileLayout
          ? 'sticky bottom-0 left-0 right-0 grid'
          : 'fixed bottom-0 left-0 right-0 grid md:hidden'
      } z-40 grid-cols-6 items-center h-16 px-1 bg-black/95 backdrop-blur-xl border-t border-white/15 shrink-0`}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleTabSelect(item.id)}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors active:scale-95 ${
              isActive ? 'text-[#C6FF00]' : 'text-slate-400 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
