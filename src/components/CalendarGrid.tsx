'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  format,
} from 'date-fns';
import { useCalendarStore } from '@/store/calendarStore';
import { DAY_NAMES, MONTH_THEMES } from '@/lib/constants';
import DateCell from './DateCell';

export default function CalendarGrid() {
  const { currentDate, darkMode, rangeStart, rangeEnd, clearRange } = useCalendarStore();
  const monthIndex = currentDate.getMonth();
  const theme = MONTH_THEMES[monthIndex];

  // Generate calendar days (Mon-Sun)
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  return (
    <div className="flex flex-col h-full">
      {/* Range info bar */}
      <AnimatePresence>
        {rangeStart && (
          <motion.div
            className="flex items-center justify-between px-3 py-2 mb-3 rounded-xl text-xs sm:text-sm"
            style={{
              background: darkMode ? `${theme.primary}12` : `${theme.primary}15`,
              border: `1px solid ${theme.accent}25`,
              color: darkMode ? theme.primary : theme.accent,
            }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold">
                {format(rangeStart, 'MMM d')}
                {rangeEnd && ` → ${format(rangeEnd, 'MMM d')}`}
              </span>
              {rangeEnd && (
                <span className="opacity-60">
                  ({Math.ceil((rangeEnd.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24)) + 1} days)
                </span>
              )}
            </div>
            <motion.button
              onClick={clearRange}
              className="px-2 py-0.5 rounded-lg font-medium transition-all"
              style={{
                backgroundColor: `${theme.accent}20`,
                color: theme.accent,
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Clear
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
        {DAY_NAMES.map((day, i) => (
          <motion.div
            key={day}
            className="text-center text-[10px] sm:text-xs font-bold uppercase tracking-wider py-1 sm:py-2"
            style={{
              color: i >= 5 ? (darkMode ? '#f87171' : '#ef4444') : darkMode ? '#9ca3af' : '#6b7280',
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            {day}
          </motion.div>
        ))}
      </div>

      {/* Calendar grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={format(currentDate, 'yyyy-MM')}
          className="grid grid-cols-7 gap-1 sm:gap-2 flex-1"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {days.map((day, index) => (
            <DateCell
              key={day.toISOString()}
              date={day}
              isCurrentMonth={isSameMonth(day, currentDate)}
              index={index}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
