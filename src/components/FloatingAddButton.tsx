'use client';

import { motion } from 'framer-motion';
import { useCalendarStore } from '@/store/calendarStore';
import { MONTH_THEMES } from '@/lib/constants';

export default function FloatingAddButton() {
  const { currentDate, darkMode, setAddNoteModalOpen } = useCalendarStore();
  const monthIndex = currentDate.getMonth();
  const theme = MONTH_THEMES[monthIndex];

  return (
    <motion.button
      onClick={() => setAddNoteModalOpen(true)}
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-30 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shadow-2xl"
      style={{
        background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
        boxShadow: `0 8px 30px ${theme.accent}40`,
      }}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
      whileHover={{
        scale: 1.1,
        rotate: 90,
        boxShadow: `0 12px 40px ${theme.accent}60`,
      }}
      whileTap={{ scale: 0.9 }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    </motion.button>
  );
}
