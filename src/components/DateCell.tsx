'use client';

import { motion } from 'framer-motion';
import { format, isSameDay, isToday } from 'date-fns';
import { useCalendarStore } from '@/store/calendarStore';
import { MONTH_THEMES, HOLIDAYS } from '@/lib/constants';
import { useState } from 'react';

interface DateCellProps {
  date: Date;
  isCurrentMonth: boolean;
  index: number;
}

export default function DateCell({ date, isCurrentMonth, index }: DateCellProps) {
  const {
    currentDate,
    selectedDate,
    rangeStart,
    rangeEnd,
    darkMode,
    handleDateClick,
    isInRange,
    isRangeStart,
    isRangeEnd,
    getNotesForDate,
  } = useCalendarStore();

  const [showTooltip, setShowTooltip] = useState(false);

  const monthIndex = currentDate.getMonth();
  const theme = MONTH_THEMES[monthIndex];
  const today = isToday(date);
  const selected = selectedDate ? isSameDay(date, selectedDate) : false;
  const inRange = isInRange(date);
  const rangeStartDate = isRangeStart(date);
  const rangeEndDate = isRangeEnd(date);
  const dayNum = date.getDate();
  const dayOfWeek = date.getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

  // Holiday check
  const dateKey = format(date, 'MM-dd');
  const holiday = HOLIDAYS[dateKey];

  // Notes for this date
  const notes = getNotesForDate(date);
  const hasNotes = notes.length > 0;

  // Styling logic
  const getBackgroundStyle = () => {
    if (rangeStartDate || rangeEndDate) {
      return {
        background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
      };
    }
    if (inRange) {
      return {
        background: darkMode ? `${theme.primary}18` : `${theme.primary}25`,
      };
    }
    if (today) {
      return {
        background: `linear-gradient(135deg, ${theme.primary}40, ${theme.accent}30)`,
        border: `2px solid ${theme.accent}60`,
      };
    }
    return {};
  };

  const getTextColor = () => {
    if (!isCurrentMonth) return darkMode ? '#4b5563' : '#d1d5db';
    if (rangeStartDate || rangeEndDate) return '#ffffff';
    if (today) return theme.accent;
    if (isWeekend) return darkMode ? '#f87171' : '#ef4444';
    return darkMode ? '#e5e7eb' : '#374151';
  };

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: index * 0.015,
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Range connector background */}
      {inRange && !rangeStartDate && !rangeEndDate && (
        <div
          className="absolute inset-y-1 -inset-x-0.5 z-0"
          style={{
            background: darkMode ? `${theme.primary}12` : `${theme.primary}18`,
          }}
        />
      )}
      {rangeStartDate && inRange && (
        <div
          className="absolute inset-y-1 left-1/2 right-0 z-0"
          style={{
            background: darkMode ? `${theme.primary}12` : `${theme.primary}18`,
          }}
        />
      )}
      {rangeEndDate && inRange && (
        <div
          className="absolute inset-y-1 left-0 right-1/2 z-0"
          style={{
            background: darkMode ? `${theme.primary}12` : `${theme.primary}18`,
          }}
        />
      )}

      <motion.button
        onClick={() => isCurrentMonth && handleDateClick(date)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`
          relative z-10 w-full aspect-square rounded-xl sm:rounded-2xl flex flex-col items-center justify-center
          transition-all duration-200 cursor-pointer select-none
          ${!isCurrentMonth ? 'opacity-30 cursor-default' : ''}
        `}
        style={{
          ...getBackgroundStyle(),
          color: getTextColor(),
        }}
        whileHover={
          isCurrentMonth
            ? {
                scale: 1.12,
                boxShadow: darkMode
                  ? `0 4px 20px ${theme.primary}30`
                  : `0 4px 20px ${theme.primary}40`,
              }
            : {}
        }
        whileTap={isCurrentMonth ? { scale: 0.92 } : {}}
      >
        <span
          className={`text-xs sm:text-sm font-semibold leading-none ${
            rangeStartDate || rangeEndDate ? 'font-extrabold text-base sm:text-lg' : ''
          } ${today && !rangeStartDate && !rangeEndDate ? 'font-bold' : ''}`}
        >
          {dayNum}
        </span>

        {/* Event / note indicators */}
        <div className="flex items-center gap-0.5 mt-0.5 sm:mt-1">
          {holiday && (
            <motion.div
              className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full"
              style={{ backgroundColor: '#ef4444' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            />
          )}
          {hasNotes && (
            <motion.div
              className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full"
              style={{ backgroundColor: theme.accent }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
            />
          )}
        </div>
      </motion.button>

      {/* Tooltip */}
      {showTooltip && isCurrentMonth && (holiday || hasNotes) && (
        <motion.div
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none min-w-[140px]"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
        >
          <div
            className="px-3 py-2 rounded-xl text-xs font-medium backdrop-blur-xl border"
            style={{
              backgroundColor: darkMode ? 'rgba(20,20,30,0.95)' : 'rgba(255,255,255,0.95)',
              borderColor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
              color: darkMode ? '#e5e7eb' : '#374151',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            }}
          >
            {holiday && (
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-red-400">🎉</span>
                <span>{holiday}</span>
              </div>
            )}
            {notes.map((note) => (
              <div key={note.id} className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: note.color }}
                />
                <span className="truncate">{note.text}</span>
              </div>
            ))}
          </div>
          <div
            className="w-2 h-2 rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1"
            style={{
              backgroundColor: darkMode ? 'rgba(20,20,30,0.95)' : 'rgba(255,255,255,0.95)',
            }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}
