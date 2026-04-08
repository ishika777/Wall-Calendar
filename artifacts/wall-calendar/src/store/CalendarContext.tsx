import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Note = {
  id: string;
  text: string;
  emoji: string;
  color: string;
  attachedDate?: string;
  createdAt: string;
};

export type DateRangeType = 'vacation' | 'focus' | 'study' | 'work' | 'rest';

export type DateRange = {
  id: string;
  startDate: string;
  endDate: string;
  type: DateRangeType;
  label?: string;
};

type CalendarSettings = {
  showWeekNumbers: boolean;
  showHolidays: boolean;
  showDailyQuote: boolean;
};

interface CalendarContextType {
  currentMonth: Date;
  setCurrentMonth: (date: Date) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  selectedHeroImage: string;
  setSelectedHeroImage: (url: string) => void;
  notes: Note[];
  setNotes: (notes: Note[]) => void;
  dateRanges: DateRange[];
  setDateRanges: (ranges: DateRange[]) => void;
  settings: CalendarSettings;
  setSettings: (settings: CalendarSettings) => void;
  addNote: (note: Note) => void;
  deleteNote: (id: string) => void;
}

const defaultSettings: CalendarSettings = {
  showWeekNumbers: false,
  showHolidays: true,
  showDailyQuote: true,
};

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

const PREFIX = 'wallcal-';

export function CalendarProvider({ children }: { children: ReactNode }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(`${PREFIX}theme`);
    return (saved as 'light' | 'dark') || 'light';
  });

  const [accentColor, setAccentColorState] = useState(() => {
    return localStorage.getItem(`${PREFIX}accent`) || '#4a90d9';
  });

  const [selectedHeroImage, setSelectedHeroImageState] = useState(() => {
    return localStorage.getItem(`${PREFIX}hero`) || 'jan';
  });

  const [notes, setNotesState] = useState<Note[]>(() => {
    const saved = localStorage.getItem(`${PREFIX}notes`);
    return saved ? JSON.parse(saved) : [];
  });

  const [dateRanges, setDateRangesState] = useState<DateRange[]>(() => {
    const saved = localStorage.getItem(`${PREFIX}ranges`);
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettingsState] = useState<CalendarSettings>(() => {
    const saved = localStorage.getItem(`${PREFIX}settings`);
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
    localStorage.setItem(`${PREFIX}theme`, newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const setAccentColor = (color: string) => {
    setAccentColorState(color);
    localStorage.setItem(`${PREFIX}accent`, color);
    document.documentElement.style.setProperty('--user-accent', color);
  };

  const setSelectedHeroImage = (url: string) => {
    setSelectedHeroImageState(url);
    localStorage.setItem(`${PREFIX}hero`, url);
  };

  const setNotes = (newNotes: Note[]) => {
    setNotesState(newNotes);
    localStorage.setItem(`${PREFIX}notes`, JSON.stringify(newNotes));
  };

  const setDateRanges = (newRanges: DateRange[]) => {
    setDateRangesState(newRanges);
    localStorage.setItem(`${PREFIX}ranges`, JSON.stringify(newRanges));
  };

  const setSettings = (newSettings: CalendarSettings) => {
    setSettingsState(newSettings);
    localStorage.setItem(`${PREFIX}settings`, JSON.stringify(newSettings));
  };

  const addNote = (note: Note) => {
    setNotes([...notes, note]);
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  // Initial setup
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
    document.documentElement.style.setProperty('--user-accent', accentColor);
  }, []);

  return (
    <CalendarContext.Provider value={{
      currentMonth, setCurrentMonth,
      theme, setTheme,
      accentColor, setAccentColor,
      selectedHeroImage, setSelectedHeroImage,
      notes, setNotes,
      dateRanges, setDateRanges,
      settings, setSettings,
      addNote, deleteNote
    }}>
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendarStore() {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error('useCalendarStore must be used within a CalendarProvider');
  }
  return context;
}
