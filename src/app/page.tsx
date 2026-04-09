'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCalendarStore } from '@/store/calendarStore';
import { MONTH_THEMES } from '@/lib/constants';
import Header from '@/components/Header';
import HeroImage from '@/components/HeroImage';
import CalendarGrid from '@/components/CalendarGrid';
import NotesPanel from '@/components/NotesPanel';
import AddNoteModal from '@/components/AddNoteModal';
import FloatingAddButton from '@/components/FloatingAddButton';
import LoadingScreen from '@/components/LoadingScreen';

export default function Home() {
  const { currentDate, darkMode, loadNotes, nextMonth, prevMonth } = useCalendarStore();
  const [isLoading, setIsLoading] = useState(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const monthIndex = currentDate.getMonth();
  const theme = MONTH_THEMES[monthIndex];

  useEffect(() => {
    loadNotes();
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [loadNotes]);

  // Swipe gesture handling
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX === null) return;
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 60) {
        if (diff > 0) prevMonth();
        else nextMonth();
      }
      setTouchStartX(null);
    },
    [touchStartX, nextMonth, prevMonth]
  );

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <div
        className="min-h-screen transition-colors duration-500"
        style={{
          backgroundColor: darkMode ? theme.bgDark : theme.bg,
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Subtle animated background pattern */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full opacity-[0.03]"
            style={{
              background: `radial-gradient(circle, ${theme.primary}, transparent)`,
              top: '-200px',
              right: '-200px',
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full opacity-[0.02]"
            style={{
              background: `radial-gradient(circle, ${theme.accent}, transparent)`,
              bottom: '-150px',
              left: '-150px',
            }}
            animate={{
              x: [0, -20, 0],
              y: [0, 30, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <Header />

        <main className="relative z-10 max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8">
            {/* Left: Hero Image */}
            <motion.div
              className="w-full lg:w-[45%] xl:w-[48%]"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden"
                style={{
                  aspectRatio: '4/3',
                  boxShadow: darkMode
                    ? `0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)`
                    : `0 20px 60px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.04)`,
                }}
              >
                <HeroImage />
              </div>

              {/* Monthly stats bar under hero image */}
              <motion.div
                className="mt-4 grid grid-cols-3 gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {[
                  { label: 'Notes', value: useCalendarStore.getState().getNotesForMonth().length.toString(), icon: '📝' },
                  { label: 'Events', value: '3', icon: '🎉' },
                  { label: 'Days Left', value: getDaysLeftInMonth().toString(), icon: '⏳' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-2xl backdrop-blur-xl border"
                    style={{
                      backgroundColor: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.6)',
                      borderColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                    }}
                    whileHover={{
                      scale: 1.03,
                      borderColor: `${theme.accent}30`,
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <span className="text-base sm:text-lg">{stat.icon}</span>
                    <div>
                      <p
                        className="text-sm sm:text-base font-bold leading-none"
                        style={{ color: darkMode ? '#f9fafb' : '#111827' }}
                      >
                        {stat.value}
                      </p>
                      <p
                        className="text-[10px] sm:text-xs font-medium opacity-60"
                        style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                      >
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Calendar Grid */}
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border backdrop-blur-xl h-full"
                style={{
                  backgroundColor: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.65)',
                  borderColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                  boxShadow: darkMode
                    ? '0 8px 40px rgba(0,0,0,0.2)'
                    : '0 8px 40px rgba(0,0,0,0.04)',
                }}
              >
                <CalendarGrid />
              </div>
            </motion.div>
          </div>
        </main>

        <NotesPanel />
        <AddNoteModal />
        <FloatingAddButton />
      </div>
    </>
  );
}

function getDaysLeftInMonth(): number {
  const now = new Date();
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return endOfMonth.getDate() - now.getDate();
}
