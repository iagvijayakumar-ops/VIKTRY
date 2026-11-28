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
  X,
  Play
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { VijtryLogo } from './ViktryLogo';

export const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Home', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'workout', label: 'Workout', icon: <Dumbbell className="w-4 h-4" /> },
  { id: 'library', label: 'Library', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'progress', label: 'Progress', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'guide', label: 'Guide', icon: <HelpCircle className="w-4 h-4" /> },
  { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> }
];

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    activeWorkout,
    activeCardio,
    restTimer,
    tickRestTimer,
    adjustRestTimer,
    stopRestTimer,
    profile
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
      {/* Desktop Fixed Left Sidebar (md:flex) */}
      <aside
        className="hidden md:flex fixed top-0 left-0 bottom-0 z-40 w-64 flex-col justify-between p-5"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderRight: 'var(--border-width) var(--border-style) var(--border-color)'
        }}
      >
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => handleTabSelect('dashboard')}
            className="cursor-pointer text-left w-full"
          >
            <VijtryLogo size="md" subtitle="Own the rep. Claim the victory." />
          </button>

          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabSelect(item.id)}
                  style={{
                    borderRadius: 'var(--radius-control)',
                    backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
                    color: isActive ? 'var(--text-on-accent)' : 'var(--text-secondary)'
                  }}
                  className="min-h-[44px] flex items-center gap-3 px-4 py-2.5 text-sm font-bold transition-all text-left hover:opacity-90"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
          <button
            type="button"
            onClick={() => handleTabSelect('workout')}
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--text-on-accent)',
              borderRadius: 'var(--radius-control)'
            }}
            className="w-full min-h-[44px] px-4 py-2.5 text-xs font-extrabold flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Start Workout
          </button>

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="truncate">
              <p className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                {profile.displayName}
              </p>
              <p className="text-[10px] truncate" style={{ color: 'var(--text-secondary)' }}>
                VIJTRY Athlete
              </p>
            </div>
            <PWAInstallButton />
          </div>
        </div>
      </aside>

      {/* Mobile Compact Sticky Top App Bar (52px height — md:hidden) */}
      <header
        className="sticky top-0 z-40 flex md:hidden items-center justify-between px-4 h-13 backdrop-blur-xl shrink-0"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderBottom: 'var(--border-width) var(--border-style) var(--border-color)'
        }}
      >
        <button
          type="button"
          onClick={() => handleTabSelect('dashboard')}
          className="flex items-center gap-2 min-h-[44px]"
        >
          <VijtryLogo size="sm" subtitle="Own the rep. Claim the victory." />
        </button>

        <div className="flex items-center gap-2">
          <PWAInstallButton />
          <button
            type="button"
            onClick={() => handleTabSelect('guide')}
            style={{
              borderRadius: 'var(--radius-control)',
              backgroundColor: activeTab === 'guide' ? 'var(--accent-primary)' : 'var(--bg-input)',
              color: activeTab === 'guide' ? 'var(--text-on-accent)' : 'var(--text-primary)',
              borderColor: 'var(--border-color)'
            }}
            className="min-h-[38px] px-2.5 py-1.5 text-xs font-bold border transition whitespace-nowrap"
          >
            Guide
          </button>
        </div>
      </header>

      {/* Floating Active Session / Rest Timer Pill positioned cleanly above Static Bottom Nav */}
      {(activeWorkout || activeCardio || restTimer.isActive) && (
        <div
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6 left-1/2 md:left-[calc(50%+8rem)] -translate-x-1/2 z-50 flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 shadow-2xl max-w-[94vw]"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderRadius: 'var(--radius-control)',
            border: '2px solid var(--accent-primary)',
            boxShadow: 'var(--shadow-card)'
          }}
        >
          {activeWorkout && (
            <button
              type="button"
              onClick={() => handleTabSelect('workout')}
              className="flex items-center gap-2 text-xs font-bold whitespace-nowrap"
              style={{ color: 'var(--text-primary)' }}
            >
              <span style={{ color: 'var(--accent-primary)' }}>●</span>
              <span>Active: {activeWorkout.splitTitle}</span>
            </button>
          )}

          {activeCardio && (
            <button
              type="button"
              onClick={() => handleTabSelect('workout')}
              className="flex items-center gap-2 text-xs font-bold whitespace-nowrap"
              style={{ color: 'var(--accent-secondary)' }}
            >
              <span>Cardio: {activeCardio.modality}</span>
            </button>
          )}

          {restTimer.isActive && (
            <div
              className="flex items-center gap-2 pl-2 border-l"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <Timer className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
              <span
                className="text-xs font-mono font-extrabold tabular-nums"
                style={{ color: 'var(--accent-primary)' }}
              >
                {Math.floor(restTimer.secondsRemaining / 60)}:
                {(restTimer.secondsRemaining % 60).toString().padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => adjustRestTimer(-15)}
                style={{
                  backgroundColor: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  borderRadius: 'var(--radius-control)'
                }}
                className="px-2 py-0.5 text-[10px] font-mono font-bold hover:opacity-80"
              >
                -15s
              </button>
              <button
                type="button"
                onClick={() => adjustRestTimer(30)}
                style={{
                  backgroundColor: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  borderRadius: 'var(--radius-control)'
                }}
                className="px-2 py-0.5 text-[10px] font-mono font-bold hover:opacity-80"
              >
                +30s
              </button>
              <button
                type="button"
                onClick={stopRestTimer}
                style={{
                  backgroundColor: 'var(--bg-input)',
                  color: 'var(--text-secondary)',
                  borderRadius: 'var(--radius-control)'
                }}
                className="p-1 hover:opacity-80"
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

/**
 * Strictly Static / Viewport-Locked Mobile Bottom Navigation Bar
 * Rendered directly inside the root shell outside any scrolling or transformed parent.
 */
export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useFormaStore();

  const handleTabSelect = (id: NavTab) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
    setActiveTab(id);
  };

  return (
    <nav
      aria-label="Mobile Primary Navigation"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderTop: 'var(--border-width) var(--border-style) var(--border-color)',
        backdropFilter: 'var(--surface-blur)',
        WebkitBackdropFilter: 'var(--surface-blur)'
      }}
      className="fixed bottom-0 left-0 right-0 z-50 w-full grid md:hidden grid-cols-6 items-center h-[calc(4rem+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] px-1"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleTabSelect(item.id)}
            style={{
              color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)'
            }}
            className="min-h-[48px] min-w-[44px] flex flex-col items-center justify-center gap-1 transition-colors active:scale-95 relative"
          >
            {isActive && (
              <span
                className="absolute top-0.5 w-6 h-0.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              />
            )}
            {item.icon}
            <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export const MobileBottomNav = BottomNav;
