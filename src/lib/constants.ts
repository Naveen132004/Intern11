export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const MONTH_IMAGES: Record<number, string> = {
  0: '/calendar/january.png',
  1: '/calendar/february.png',
  2: '/calendar/march.png',
  3: '/calendar/april.png',
  4: '/calendar/may.png',
  5: '/calendar/june.png',
  6: '/calendar/july.png',
  7: '/calendar/august.png',
  8: '/calendar/september.png',
  9: '/calendar/october.png',
  10: '/calendar/november.png',
  11: '/calendar/december.png',
};

// Dynamic color themes per month (extracted / inspired by hero images)
export const MONTH_THEMES: Record<number, { primary: string; secondary: string; accent: string; bg: string; bgDark: string }> = {
  0: { primary: '#93c5fd', secondary: '#60a5fa', accent: '#3b82f6', bg: '#eff6ff', bgDark: '#0c1929' },
  1: { primary: '#f9a8d4', secondary: '#f472b6', accent: '#ec4899', bg: '#fdf2f8', bgDark: '#1a0a14' },
  2: { primary: '#86efac', secondary: '#4ade80', accent: '#22c55e', bg: '#f0fdf4', bgDark: '#0a1a0e' },
  3: { primary: '#fbbf24', secondary: '#f59e0b', accent: '#d97706', bg: '#fffbeb', bgDark: '#1a1506' },
  4: { primary: '#c084fc', secondary: '#a855f7', accent: '#9333ea', bg: '#faf5ff', bgDark: '#150a20' },
  5: { primary: '#fdba74', secondary: '#fb923c', accent: '#f97316', bg: '#fff7ed', bgDark: '#1a1208' },
  6: { primary: '#fde047', secondary: '#facc15', accent: '#eab308', bg: '#fefce8', bgDark: '#1a1804' },
  7: { primary: '#fb923c', secondary: '#f97316', accent: '#ea580c', bg: '#fff7ed', bgDark: '#1a120a' },
  8: { primary: '#fca5a5', secondary: '#f87171', accent: '#ef4444', bg: '#fef2f2', bgDark: '#1a0a0a' },
  9: { primary: '#fdba74', secondary: '#f97316', accent: '#ea580c', bg: '#fff7ed', bgDark: '#1a120a' },
  10: { primary: '#d4a574', secondary: '#b8860b', accent: '#8b6914', bg: '#fdf8f0', bgDark: '#1a1408' },
  11: { primary: '#93c5fd', secondary: '#60a5fa', accent: '#3b82f6', bg: '#eff6ff', bgDark: '#0c1525' },
};

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const HOLIDAYS: Record<string, string> = {
  '01-01': "New Year's Day",
  '01-26': 'Republic Day',
  '02-14': "Valentine's Day",
  '03-08': "Women's Day",
  '05-01': 'May Day',
  '06-21': 'Yoga Day',
  '08-15': 'Independence Day',
  '10-02': 'Gandhi Jayanti',
  '10-31': 'Halloween',
  '11-14': "Children's Day",
  '12-25': 'Christmas',
  '12-31': "New Year's Eve",
};

export const NOTE_COLORS = [
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Violet', value: '#8b5cf6' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Yellow', value: '#eab308' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Cyan', value: '#06b6d4' },
];
