import React, { useState, useMemo } from 'react';
import { useCalendarStore, DateRange, DateRangeType } from '@/store/CalendarContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { holidays } from '@/data/holidays';
import RangeTypeModal from './RangeTypeModal';
import NoteModal from './NoteModal';
import DatePopover from './DatePopover';

const RANGE_COLORS = {
  vacation: { from: '#FF6B6B', to: '#FFA07A', icon: '🏖️' },
  focus: { from: '#3B82F6', to: '#6366F1', icon: '🎯' },
  study: { from: '#8B5CF6', to: '#A78BFA', icon: '📚' },
  work: { from: '#64748B', to: '#94A3B8', icon: '💼' },
  rest: { from: '#10B981', to: '#34D399', icon: '🌿' },
};

export default function DateGrid() {
  const { 
    currentMonth, setCurrentMonth, 
    notes, dateRanges, setDateRanges,
    settings 
  } = useCalendarStore();

  const [direction, setDirection] = useState(1);
  const [selectionStart, setSelectionStart] = useState<string | null>(null);
  const [hoverDate, setHoverDate] = useState<string | null>(null);
  
  const [isRangeModalOpen, setIsRangeModalOpen] = useState(false);
  const [pendingRangeEnd, setPendingRangeEnd] = useState<string | null>(null);
  
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [selectedDateForNote, setSelectedDateForNote] = useState<string | undefined>();

  const nextMonth = () => {
    setDirection(1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setDirection(-1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  // Adjust to make Monday the first day of the week
  const startingEmptyCells = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const days = useMemo(() => {
    const grid: { date: Date; dateStr: string; isCurrentMonth: boolean }[] = [];
    
    // Previous month ghost days
    const prevMonthDays = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 0).getDate();
    for (let i = startingEmptyCells - 1; i >= 0; i--) {
      const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, prevMonthDays - i);
      const str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      grid.push({ date: d, dateStr: str, isCurrentMonth: false });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
      const str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      grid.push({ date: d, dateStr: str, isCurrentMonth: true });
    }

    // Next month ghost days (fill to 42 cells = 6 rows)
    let nextMonthDay = 1;
    while (grid.length < 42) {
      const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, nextMonthDay++);
      const str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      grid.push({ date: d, dateStr: str, isCurrentMonth: false });
    }

    return grid;
  }, [currentMonth, startingEmptyCells, daysInMonth]);

  const todayStr = (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })();

  const handleDateClick = (dateStr: string) => {
    if (!selectionStart) {
      setSelectionStart(dateStr);
    } else {
      // Second click finishes the range
      if (dateStr < selectionStart) {
        // Swap if clicked backwards
        setPendingRangeEnd(selectionStart);
        setSelectionStart(dateStr);
      } else {
        setPendingRangeEnd(dateStr);
      }
      setIsRangeModalOpen(true);
    }
  };

  const handleRangeSave = (type: DateRangeType, label: string) => {
    if (selectionStart && pendingRangeEnd) {
      const newRange: DateRange = {
        id: crypto.randomUUID(),
        startDate: selectionStart,
        endDate: pendingRangeEnd,
        type,
        label
      };
      setDateRanges([...dateRanges, newRange]);
    }
    setSelectionStart(null);
    setPendingRangeEnd(null);
    setIsRangeModalOpen(false);
  };

  const getRangeForDate = (dateStr: string) => {
    return dateRanges.find(r => dateStr >= r.startDate && dateStr <= r.endDate);
  };

  const isDateInSelection = (dateStr: string) => {
    if (!selectionStart || !hoverDate) return false;
    const start = selectionStart < hoverDate ? selectionStart : hoverDate;
    const end = selectionStart < hoverDate ? hoverDate : selectionStart;
    return dateStr >= start && dateStr <= end;
  };

  return (
    <div className="w-full flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <Button variant="ghost" size="icon" onClick={prevMonth} className="rounded-full">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <h2 className="font-playfair font-bold text-xl md:text-2xl text-foreground">
          {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h2>
        <Button variant="ghost" size="icon" onClick={nextMonth} className="rounded-full">
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <div className="grid grid-cols-7 mb-2">
        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
          <div key={day} className="text-center text-[10px] md:text-xs font-semibold text-muted-foreground tracking-widest">
            {day}
          </div>
        ))}
      </div>

      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentMonth.toISOString()}
            custom={direction}
            initial={{ x: 100 * direction, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100 * direction, opacity: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="absolute inset-0 grid grid-cols-7 grid-rows-6 gap-1 md:gap-2"
          >
            {days.map(({ date, dateStr, isCurrentMonth }, i) => {
              const isToday = dateStr === todayStr;
              const range = getRangeForDate(dateStr);
              const inSelection = isDateInSelection(dateStr);
              const dayNotes = notes.filter(n => n.attachedDate === dateStr);
              
              const monthDay = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
              const holiday = settings.showHolidays ? holidays.find(h => h.date === monthDay) : null;

              const isRangeStart = range?.startDate === dateStr;
              const isRangeEnd = range?.endDate === dateStr;

              return (
                <DatePopover 
                  key={dateStr} 
                  date={date} 
                  dateStr={dateStr}
                  onAddNote={() => {
                    setSelectedDateForNote(dateStr);
                    setIsNoteModalOpen(true);
                  }}
                >
                  <motion.button
                    whileHover={{ y: -2 }}
                    className={`
                      relative flex flex-col items-center justify-start pt-1 pb-1 md:pt-2 rounded-md transition-colors w-full h-full
                      ${!isCurrentMonth ? 'opacity-40 hover:opacity-80' : 'hover:bg-muted/50'}
                      ${isToday ? 'animate-[pulse-ring_2s_infinite] bg-muted/20' : ''}
                    `}
                    style={{
                      ...(range ? {
                        background: `linear-gradient(to right, ${RANGE_COLORS[range.type].from}20, ${RANGE_COLORS[range.type].to}20)`,
                        borderTopLeftRadius: isRangeStart ? '0.5rem' : '0',
                        borderBottomLeftRadius: isRangeStart ? '0.5rem' : '0',
                        borderTopRightRadius: isRangeEnd ? '0.5rem' : '0',
                        borderBottomRightRadius: isRangeEnd ? '0.5rem' : '0',
                      } : {}),
                      ...(inSelection && !range ? { backgroundColor: 'var(--muted)' } : {})
                    }}
                    onClick={(e) => {
                      // Only trigger range selection if ctrl/cmd is pressed, otherwise let popover handle click?
                      // Wait, popover triggers on click by default. Let's make range selection require shift-click or just use regular click and popover on double click/long press? 
                      // The prompt says "First click = start date, second click = end date". 
                      // Let's modify Popover to be context menu (right click) or just a trigger that we can control.
                      // Actually, if we just use onClick for range, we can't open popover easily.
                      // Let's just use Popover with a small info button, OR just stick to range selection.
                      // Prompt: "Date popover: popover for clicking a date".
                      // Prompt: "Interaction: Date Range Selection - First click = start date, second click = end date".
                      // Let's make range selection happen on Alt-Click, or maybe the popover opens, and from the popover you can start a range.
                      // For now, let's just do standard click is range selection if selection start exists, else it opens popover.
                      // Actually PopoverTrigger intercepts click. I'll just remove PopoverTrigger and use controlled popover later if needed, but for now let's just use the Popover as requested. 
                      // Wait, if I wrap the button in PopoverTrigger, the click opens popover. Range selection won't work easily.
                      // I will handle click manually and if range selection is active, intercept it.
                      if (selectionStart) {
                        e.preventDefault();
                        handleDateClick(dateStr);
                      } else {
                        // Let popover open
                      }
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      handleDateClick(dateStr);
                    }}
                    onMouseEnter={() => setHoverDate(dateStr)}
                  >
                    <span className={`text-sm md:text-base font-medium ${isToday ? 'text-primary font-bold' : 'text-foreground'}`}>
                      {date.getDate()}
                    </span>

                    {/* Note Dots */}
                    {dayNotes.length > 0 && (
                      <div className="flex gap-0.5 mt-1">
                        {dayNotes.slice(0, 3).map(n => (
                          <div key={n.id} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: n.color }} />
                        ))}
                      </div>
                    )}

                    {/* Holiday */}
                    {holiday && (
                      <span className="absolute bottom-1 text-[8px] md:text-[10px] text-destructive leading-tight truncate px-1 max-w-full">
                        {holiday.name}
                      </span>
                    )}

                    {/* Range icons */}
                    {isRangeStart && range && (
                      <span className="absolute -top-2 -left-1 text-xs md:text-sm drop-shadow-sm z-10">
                        {RANGE_COLORS[range.type].icon}
                      </span>
                    )}
                  </motion.button>
                </DatePopover>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Legend / Info */}
      <div className="mt-4 pt-4 border-t flex flex-wrap gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="text-xs">Right-click a date to start selecting a range</span>
        </div>
        {dateRanges.length > 0 && (
          <div className="flex flex-wrap gap-3 items-center ml-auto">
            {dateRanges.slice(-3).map(r => (
              <div key={r.id} className="flex items-center gap-1">
                <span>{RANGE_COLORS[r.type].icon}</span>
                <span className="text-xs">{r.label || r.type}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <RangeTypeModal
        isOpen={isRangeModalOpen}
        onClose={() => {
          setIsRangeModalOpen(false);
          setSelectionStart(null);
          setPendingRangeEnd(null);
        }}
        onSelect={handleRangeSave}
        startDate={selectionStart!}
        endDate={pendingRangeEnd!}
      />

      <NoteModal
        isOpen={isNoteModalOpen}
        onClose={() => setIsNoteModalOpen(false)}
        attachedDate={selectedDateForNote}
      />
    </div>
  );
}
