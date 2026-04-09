'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useCalendarStore } from '@/store/calendarStore';
import { MONTH_IMAGES, MONTH_NAMES, MONTH_THEMES } from '@/lib/constants';
import { format } from 'date-fns';

export default function HeroImage() {
  const { currentDate, darkMode } = useCalendarStore();
  const monthIndex = currentDate.getMonth();
  const theme = MONTH_THEMES[monthIndex];
  const imageSrc = MONTH_IMAGES[monthIndex];

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl sm:rounded-3xl">
      {/* Animated background gradient overlay */}
      <motion.div
        className="absolute inset-0 z-10"
        style={{
          background: darkMode
            ? `linear-gradient(180deg, transparent 30%, ${theme.bgDark}ee 100%)`
            : `linear-gradient(180deg, transparent 40%, rgba(255,255,255,0.3) 100%)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* Glassmorphic month label overlay */}
      <motion.div
        className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 flex flex-col gap-1"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <div
          className="px-4 py-2 sm:px-5 sm:py-3 rounded-2xl backdrop-blur-xl"
          style={{
            backgroundColor: darkMode ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.6)',
            border: `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.4)'}`,
          }}
        >
          <h2
            className="text-xl sm:text-3xl font-bold tracking-tight"
            style={{ color: darkMode ? '#f9fafb' : '#111827' }}
          >
            {MONTH_NAMES[monthIndex]}
          </h2>
          <p
            className="text-xs sm:text-sm font-medium opacity-70"
            style={{ color: darkMode ? '#d1d5db' : '#4b5563' }}
          >
            {format(currentDate, 'yyyy')}
          </p>
        </div>
      </motion.div>

      {/* Decorative pin */}
      <motion.div
        className="absolute top-3 left-1/2 -translate-x-1/2 z-20 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #e5e7eb, #9ca3af)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 300 }}
      >
        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-gray-500" />
      </motion.div>

      {/* Image with flip transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={monthIndex}
          className="relative w-full h-full"
          initial={{ rotateX: 90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: -90, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1200 }}
        >
          <Image
            src={imageSrc}
            alt={`${MONTH_NAMES[monthIndex]} landscape`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle inner shadow for depth */}
      <div
        className="absolute inset-0 z-10 pointer-events-none rounded-2xl sm:rounded-3xl"
        style={{
          boxShadow: darkMode
            ? 'inset 0 0 60px rgba(0,0,0,0.4)'
            : 'inset 0 0 40px rgba(0,0,0,0.08)',
        }}
      />
    </div>
  );
}
