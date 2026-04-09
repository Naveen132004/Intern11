import { create } from 'zustand';
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format,
  addMonths,
  subMonths,
  isSameDay,
  isWithinInterval,
  isBefore,
  isAfter,
} from 'date-fns';

export interface CalendarNote {
  id: string;
  date: string; // ISO string for single date
  endDate?: string; // ISO string for range end
  text: string;
  color: string;
  createdAt: string;
}

interface CalendarState {
  currentDate: Date;
  selectedDate: Date | null;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  isDragging: boolean;
  notes: CalendarNote[];
  darkMode: boolean;
  notesPanelOpen: boolean;
  addNoteModalOpen: boolean;

  // Actions
  nextMonth: () => void;
  prevMonth: () => void;
  goToToday: () => void;
  setSelectedDate: (date: Date | null) => void;
  setRangeStart: (date: Date | null) => void;
  setRangeEnd: (date: Date | null) => void;
  setIsDragging: (dragging: boolean) => void;
  handleDateClick: (date: Date) => void;
  handleDateHover: (date: Date) => void;
  clearRange: () => void;
  addNote: (note: Omit<CalendarNote, 'id' | 'createdAt'>) => void;
  deleteNote: (id: string) => void;
  updateNote: (id: string, text: string) => void;
  toggleDarkMode: () => void;
  setNotesPanelOpen: (open: boolean) => void;
  setAddNoteModalOpen: (open: boolean) => void;
  loadNotes: () => void;

  // Computed helpers
  getNotesForDate: (date: Date) => CalendarNote[];
  getNotesForMonth: () => CalendarNote[];
  isInRange: (date: Date) => boolean;
  isRangeStart: (date: Date) => boolean;
  isRangeEnd: (date: Date) => boolean;
}

const NOTE_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
  '#f97316', '#eab308', '#22c55e', '#06b6d4',
];

function getRandomColor() {
  return NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
}

function saveNotesToStorage(notes: CalendarNote[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('wall-calendar-notes', JSON.stringify(notes));
  }
}

function loadNotesFromStorage(): CalendarNote[] {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('wall-calendar-notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
  }
  return [];
}

export const useCalendarStore = create<CalendarState>((set, get) => ({
  currentDate: new Date(),
  selectedDate: null,
  rangeStart: null,
  rangeEnd: null,
  isDragging: false,
  notes: [],
  darkMode: false,
  notesPanelOpen: false,
  addNoteModalOpen: false,

  nextMonth: () => set((state) => ({ currentDate: addMonths(state.currentDate, 1) })),
  prevMonth: () => set((state) => ({ currentDate: subMonths(state.currentDate, 1) })),
  goToToday: () => set({ currentDate: new Date(), selectedDate: new Date() }),

  setSelectedDate: (date) => set({ selectedDate: date }),
  setRangeStart: (date) => set({ rangeStart: date }),
  setRangeEnd: (date) => set({ rangeEnd: date }),
  setIsDragging: (dragging) => set({ isDragging: dragging }),

  handleDateClick: (date: Date) => {
    const { rangeStart, rangeEnd } = get();
    if (!rangeStart || (rangeStart && rangeEnd)) {
      // Start new selection
      set({
        rangeStart: date,
        rangeEnd: null,
        selectedDate: date,
      });
    } else {
      // Complete range
      if (isBefore(date, rangeStart)) {
        set({ rangeStart: date, rangeEnd: rangeStart, selectedDate: date });
      } else {
        set({ rangeEnd: date, selectedDate: date });
      }
    }
  },

  handleDateHover: (date: Date) => {
    const { isDragging, rangeStart, rangeEnd } = get();
    if (isDragging && rangeStart && !rangeEnd) {
      // Live preview during drag
    }
  },

  clearRange: () => set({ rangeStart: null, rangeEnd: null, selectedDate: null }),

  addNote: (note) => {
    const newNote: CalendarNote = {
      ...note,
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      createdAt: new Date().toISOString(),
      color: note.color || getRandomColor(),
    };
    const updated = [...get().notes, newNote];
    saveNotesToStorage(updated);
    set({ notes: updated, addNoteModalOpen: false });
  },

  deleteNote: (id) => {
    const updated = get().notes.filter((n) => n.id !== id);
    saveNotesToStorage(updated);
    set({ notes: updated });
  },

  updateNote: (id, text) => {
    const updated = get().notes.map((n) => (n.id === id ? { ...n, text } : n));
    saveNotesToStorage(updated);
    set({ notes: updated });
  },

  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  setNotesPanelOpen: (open) => set({ notesPanelOpen: open }),
  setAddNoteModalOpen: (open) => set({ addNoteModalOpen: open }),

  loadNotes: () => {
    const notes = loadNotesFromStorage();
    set({ notes });
  },

  getNotesForDate: (date: Date) => {
    return get().notes.filter((note) => {
      const noteDate = new Date(note.date);
      if (note.endDate) {
        const noteEndDate = new Date(note.endDate);
        return isWithinInterval(date, { start: noteDate, end: noteEndDate });
      }
      return isSameDay(noteDate, date);
    });
  },

  getNotesForMonth: () => {
    const { currentDate, notes } = get();
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    return notes.filter((note) => {
      const noteDate = new Date(note.date);
      return isWithinInterval(noteDate, { start: monthStart, end: monthEnd });
    });
  },

  isInRange: (date: Date) => {
    const { rangeStart, rangeEnd } = get();
    if (!rangeStart || !rangeEnd) return false;
    const start = isBefore(rangeStart, rangeEnd) ? rangeStart : rangeEnd;
    const end = isAfter(rangeStart, rangeEnd) ? rangeStart : rangeEnd;
    return isWithinInterval(date, { start, end });
  },

  isRangeStart: (date: Date) => {
    const { rangeStart } = get();
    return rangeStart ? isSameDay(date, rangeStart) : false;
  },

  isRangeEnd: (date: Date) => {
    const { rangeEnd } = get();
    return rangeEnd ? isSameDay(date, rangeEnd) : false;
  },
}));
