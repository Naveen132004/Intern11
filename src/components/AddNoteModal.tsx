'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { useCalendarStore } from '@/store/calendarStore';
import { MONTH_THEMES, NOTE_COLORS } from '@/lib/constants';
import { useState } from 'react';

export default function AddNoteModal() {
  const {
    currentDate,
    darkMode,
    addNoteModalOpen,
    setAddNoteModalOpen,
    selectedDate,
    rangeStart,
    rangeEnd,
    addNote,
  } = useCalendarStore();

  const monthIndex = currentDate.getMonth();
  const theme = MONTH_THEMES[monthIndex];

  const [noteText, setNoteText] = useState('');
  const [noteColor, setNoteColor] = useState(NOTE_COLORS[0].value);
  const [noteType, setNoteType] = useState<'date' | 'range' | 'month'>('date');

  const handleSubmit = () => {
    if (!noteText.trim()) return;

    let date: string;
    let endDate: string | undefined;

    if (noteType === 'range' && rangeStart && rangeEnd) {
      date = rangeStart.toISOString();
      endDate = rangeEnd.toISOString();
    } else if (noteType === 'date' && selectedDate) {
      date = selectedDate.toISOString();
    } else {
      // Monthly note — attach to 1st of month
      date = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).toISOString();
    }

    addNote({
      date: date!,
      endDate,
      text: noteText.trim(),
      color: noteColor,
    });

    setNoteText('');
    setNoteColor(NOTE_COLORS[0].value);
  };

  const getDateLabel = () => {
    if (noteType === 'range' && rangeStart && rangeEnd) {
      return `${format(rangeStart, 'MMM d')} → ${format(rangeEnd, 'MMM d, yyyy')}`;
    }
    if (noteType === 'date' && selectedDate) {
      return format(selectedDate, 'EEEE, MMMM d, yyyy');
    }
    return format(currentDate, 'MMMM yyyy');
  };

  return (
    <AnimatePresence>
      {addNoteModalOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 backdrop-blur-sm"
            style={{ backgroundColor: darkMode ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.3)' }}
            onClick={() => setAddNoteModalOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-md rounded-3xl overflow-hidden border"
            style={{
              backgroundColor: darkMode ? 'rgba(20,20,35,0.98)' : 'rgba(255,255,255,0.98)',
              borderColor: darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
              boxShadow: darkMode
                ? '0 25px 60px rgba(0,0,0,0.5)'
                : '0 25px 60px rgba(0,0,0,0.15)',
            }}
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header gradient */}
            <div
              className="h-1.5"
              style={{
                background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})`,
              }}
            />

            <div className="p-5 sm:p-6">
              {/* Title */}
              <div className="flex items-center justify-between mb-5">
                <h3
                  className="text-lg font-bold"
                  style={{ color: darkMode ? '#f9fafb' : '#111827' }}
                >
                  Add Note
                </h3>
                <motion.button
                  onClick={() => setAddNoteModalOpen(false)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                    color: darkMode ? '#9ca3af' : '#6b7280',
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </motion.button>
              </div>

              {/* Note type selector */}
              <div className="flex gap-2 mb-4">
                {(['date', 'range', 'month'] as const).map((type) => {
                  const isDisabled =
                    (type === 'date' && !selectedDate) ||
                    (type === 'range' && (!rangeStart || !rangeEnd));
                  return (
                    <motion.button
                      key={type}
                      onClick={() => !isDisabled && setNoteType(type)}
                      className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
                        isDisabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                      }`}
                      style={{
                        backgroundColor:
                          noteType === type
                            ? `${theme.accent}20`
                            : darkMode
                            ? 'rgba(255,255,255,0.04)'
                            : 'rgba(0,0,0,0.03)',
                        color:
                          noteType === type
                            ? theme.accent
                            : darkMode
                            ? '#9ca3af'
                            : '#6b7280',
                        border: noteType === type ? `1px solid ${theme.accent}30` : '1px solid transparent',
                      }}
                      whileHover={!isDisabled ? { scale: 1.03 } : {}}
                      whileTap={!isDisabled ? { scale: 0.97 } : {}}
                    >
                      {type}
                    </motion.button>
                  );
                })}
              </div>

              {/* Date label */}
              <div
                className="px-3 py-2 rounded-xl mb-4 text-xs sm:text-sm font-medium"
                style={{
                  backgroundColor: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
                  color: darkMode ? '#d1d5db' : '#4b5563',
                }}
              >
                📅 {getDateLabel()}
              </div>

              {/* Note text */}
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Write your note..."
                className="w-full px-4 py-3 rounded-2xl text-sm border-none outline-none resize-none h-24 transition-all"
                style={{
                  backgroundColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)',
                  color: darkMode ? '#e5e7eb' : '#374151',
                }}
                autoFocus
              />

              {/* Color picker */}
              <div className="flex items-center gap-2 mt-4 mb-5">
                <span
                  className="text-xs font-medium"
                  style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                >
                  Color:
                </span>
                <div className="flex gap-1.5">
                  {NOTE_COLORS.map((color) => (
                    <motion.button
                      key={color.value}
                      onClick={() => setNoteColor(color.value)}
                      className="w-6 h-6 rounded-full border-2 transition-all"
                      style={{
                        backgroundColor: color.value,
                        borderColor: noteColor === color.value ? color.value : 'transparent',
                        boxShadow:
                          noteColor === color.value ? `0 0 0 3px ${color.value}30` : 'none',
                      }}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                  ))}
                </div>
              </div>

              {/* Submit */}
              <motion.button
                onClick={handleSubmit}
                disabled={!noteText.trim()}
                className="w-full py-3 rounded-2xl text-sm font-bold text-white transition-all"
                style={{
                  background: noteText.trim()
                    ? `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`
                    : darkMode
                    ? 'rgba(255,255,255,0.06)'
                    : 'rgba(0,0,0,0.06)',
                  color: noteText.trim() ? '#ffffff' : darkMode ? '#4b5563' : '#d1d5db',
                  cursor: noteText.trim() ? 'pointer' : 'not-allowed',
                }}
                whileHover={noteText.trim() ? { scale: 1.02 } : {}}
                whileTap={noteText.trim() ? { scale: 0.98 } : {}}
              >
                {noteText.trim() ? 'Add Note' : 'Type something...'}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
