'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { format, isSameDay } from 'date-fns';
import { useCalendarStore } from '@/store/calendarStore';
import { MONTH_THEMES } from '@/lib/constants';
import { useState } from 'react';

export default function NotesPanel() {
  const {
    currentDate,
    darkMode,
    notesPanelOpen,
    setNotesPanelOpen,
    notes,
    selectedDate,
    rangeStart,
    rangeEnd,
    deleteNote,
    updateNote,
    getNotesForMonth,
    setAddNoteModalOpen,
  } = useCalendarStore();

  const monthIndex = currentDate.getMonth();
  const theme = MONTH_THEMES[monthIndex];
  const monthNotes = getNotesForMonth();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const startEdit = (id: string, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = () => {
    if (editingId && editText.trim()) {
      updateNote(editingId, editText.trim());
      setEditingId(null);
      setEditText('');
    }
  };

  return (
    <AnimatePresence>
      {notesPanelOpen && (
        <motion.div
          className="fixed right-0 top-0 bottom-0 z-40 w-full sm:w-[380px] lg:w-[400px] overflow-hidden"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          {/* Backdrop on mobile */}
          <motion.div
            className="absolute inset-0 sm:hidden"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
            onClick={() => setNotesPanelOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <div
            className="relative h-full flex flex-col backdrop-blur-2xl border-l"
            style={{
              backgroundColor: darkMode ? 'rgba(15,15,25,0.95)' : 'rgba(255,255,255,0.92)',
              borderColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
            }}
          >
            {/* Panel header */}
            <div className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </motion.div>
                <div>
                  <h3
                    className="text-sm font-bold"
                    style={{ color: darkMode ? '#f9fafb' : '#111827' }}
                  >
                    Notes
                  </h3>
                  <p
                    className="text-xs opacity-60"
                    style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}
                  >
                    {format(currentDate, 'MMMM yyyy')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  onClick={() => setAddNoteModalOpen(true)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </motion.button>

                <motion.button
                  onClick={() => setNotesPanelOpen(false)}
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
            </div>

            {/* Notes list */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {monthNotes.length === 0 ? (
                <motion.div
                  className="flex flex-col items-center justify-center h-full text-center px-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.div
                    className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5"
                    style={{
                      background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                    }}
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={darkMode ? '#4b5563' : '#d1d5db'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                  </motion.div>
                  <h4
                    className="text-base font-semibold mb-2"
                    style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}
                  >
                    No notes yet
                  </h4>
                  <p
                    className="text-xs leading-relaxed mb-4"
                    style={{ color: darkMode ? '#4b5563' : '#d1d5db' }}
                  >
                    Select a date and add your first note<br />to get started!
                  </p>
                  <motion.button
                    onClick={() => setAddNoteModalOpen(true)}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Add a Note
                  </motion.button>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  {monthNotes.map((note, index) => (
                    <motion.div
                      key={note.id}
                      className="group rounded-2xl p-3 sm:p-4 border transition-all"
                      style={{
                        backgroundColor: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                        borderColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                      }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{
                        borderColor: `${note.color}40`,
                        backgroundColor: darkMode ? `${note.color}08` : `${note.color}06`,
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                          style={{ backgroundColor: note.color }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md"
                              style={{
                                backgroundColor: `${note.color}15`,
                                color: note.color,
                              }}
                            >
                              {format(new Date(note.date), 'MMM d')}
                              {note.endDate && ` → ${format(new Date(note.endDate), 'MMM d')}`}
                            </span>
                          </div>

                          {editingId === note.id ? (
                            <div className="flex gap-2 mt-2">
                              <input
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                                className="flex-1 px-3 py-1.5 rounded-lg text-sm border-none outline-none"
                                style={{
                                  backgroundColor: darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                                  color: darkMode ? '#e5e7eb' : '#374151',
                                }}
                                autoFocus
                              />
                              <motion.button
                                onClick={saveEdit}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                                style={{ backgroundColor: theme.accent }}
                                whileTap={{ scale: 0.9 }}
                              >
                                Save
                              </motion.button>
                            </div>
                          ) : (
                            <p
                              className="text-xs sm:text-sm leading-relaxed"
                              style={{ color: darkMode ? '#d1d5db' : '#4b5563' }}
                            >
                              {note.text}
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <motion.button
                            onClick={() => startEdit(note.id, note.text)}
                            className="w-6 h-6 rounded-lg flex items-center justify-center"
                            style={{
                              backgroundColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                              color: darkMode ? '#9ca3af' : '#6b7280',
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </motion.button>
                          <motion.button
                            onClick={() => deleteNote(note.id)}
                            className="w-6 h-6 rounded-lg flex items-center justify-center"
                            style={{
                              backgroundColor: 'rgba(239,68,68,0.1)',
                              color: '#ef4444',
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
